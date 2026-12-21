import { useState } from 'react';

function useToggle() {
    const [isVisible, setIsVisible] = useState(false);

    function toggle() {
        setIsVisible(previous => !previous);
    }

    return {
        isVisible,
        toggle
    };
}

export default useToggle;