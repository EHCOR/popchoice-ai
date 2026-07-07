import type {ComponentProps} from "react";

export default function TextBox(props: ComponentProps<"input">) {
    return (
        <input className="w-full max-w-81.25 h-[clamp(2.75rem,7vh,3.75rem)] flex items-center justify-center text-center font-main rounded-lg text-[18px] bg-input-bg placeholder:text-button-text text-white"
            {...props}
        />
    );
}