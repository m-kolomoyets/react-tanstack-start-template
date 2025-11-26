import type { Query } from '@tanstack/react-query';
import type { BaseErrorResponse } from '@/types';
import { HTTPError } from 'ky';
import { COMMON_ERROR_MESSAGE } from '@/constants';
import { getQueryClient } from '@/queries/@getQueryClient';

export const parseHTTPError = async (error: HTTPError) => {
    const clonedResponse = error.response.clone();
    const parsedErrorResponse: BaseErrorResponse = await clonedResponse.json();

    return Array.isArray(parsedErrorResponse.message)
        ? parsedErrorResponse.message[0]
        : parsedErrorResponse.message || COMMON_ERROR_MESSAGE;
};

export const parseError = async (error: unknown) => {
    if (error instanceof HTTPError) {
        const parsedErrorMessage = await parseHTTPError(error);

        return parsedErrorMessage;
    }

    if (error instanceof Error) {
        return error.message;
    }

    return COMMON_ERROR_MESSAGE;
};

const errorHandler = async (error: unknown, query?: Query<unknown, unknown, unknown>) => {
    const hasQueryData = query?.state.data !== undefined;

    if (error instanceof HTTPError) {
        const errorStatus = error.response?.status;

        if (errorStatus === 401) {
            getQueryClient().clear();
            return;
        }

        if (hasQueryData && error.message) {
            const parsedErrorMessage = await parseHTTPError(error);

            // TODO: add toast notification
            // eslint-disable-next-line no-console
            console.error(parsedErrorMessage);
        }

        return;
    }

    if (hasQueryData && error instanceof Error) {
        const errorMessage = error.message || COMMON_ERROR_MESSAGE;

        // TODO: add toast notification
        // eslint-disable-next-line no-console
        console.error(errorMessage);
    }
};

export const queryErrorHandler = (error: unknown, query: Query<unknown, unknown, unknown>) => {
    errorHandler(error, query);
};

export const mutationErrorHandler = (error: unknown) => {
    errorHandler(error, undefined);
};
