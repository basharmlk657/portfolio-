"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface LoaderContextValue {
    isLoading: boolean;
    isFirstLoad: boolean;
    done: () => void;
    markFirstLoadDone: () => void;
}

const LoaderContext = createContext<LoaderContextValue>({
    isLoading: true,
    isFirstLoad: true,
    done: () => {},
    markFirstLoadDone: () => {},
});

export function LoaderProvider({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(true);
    const [isFirstLoad, setIsFirstLoad] = useState(true);

    const done = useCallback(() => setIsLoading(false), []);
    const markFirstLoadDone = useCallback(() => setIsFirstLoad(false), []);

    return (
        <LoaderContext.Provider value={{ isLoading, isFirstLoad, done, markFirstLoadDone }}>
            {children}
        </LoaderContext.Provider>
    );
}

export function useLoader() {
    return useContext(LoaderContext);
}
