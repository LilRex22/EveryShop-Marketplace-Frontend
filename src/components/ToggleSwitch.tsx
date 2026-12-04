type prop = {
    enabled: boolean;
    setEnabled: (value: boolean) => void;
}

export function ToggleSwitch({enabled, setEnabled} : prop) {

    return (
        <button
            type="button"
            role="switch"
            aria-checked={enabled}
            onClick={() => setEnabled(!enabled)}
            className={`relative w-12 h-6 rounded-full transition-colors ${
                enabled
                    ? "bg-green-600"
                    : "bg-white border-2 border-gray-800"
            }`}
        >
            <span
                className={`absolute w-4 h-4 top-1/2 -translate-y-1/2 rounded-full transition-[left] duration-200 ${
                    enabled
                        ? "left-7 bg-white"
                        : "left-1 bg-gray-400"
                }`}
            />
        </button>
    );
}