import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";

export function useAppNavigate() {
    const navigate = useNavigate();
    const goTo = useCallback((path, options) => navigate(path, options), [navigate]);
    const goBack = useCallback(() => navigate(-1), [navigate]);
    const goForward = useCallback(() => navigate(1), [navigate]);
    const replace = useCallback((path) => navigate(path, { replace: true }), [navigate]);

    return useMemo(
        () => ({ goTo, goBack, goForward, replace }),
        [goTo, goBack, goForward, replace],
    );
}