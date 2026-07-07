import type {ComponentProps} from "react";

export default function TextBox(props: ComponentProps<"input">) {
    return (
        <input className="grow w-full h-full flex items-center justify-center text-center font-main rounded-lg text-[18px] bg-input-bg placeholder:text-button-text text-white max-w-81.25 max-h-15"
            {...props}
        />
    );
}