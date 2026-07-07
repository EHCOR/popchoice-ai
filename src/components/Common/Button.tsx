import type {ComponentProps} from "react";

export default function Button(props: ComponentProps<"button">) {
    return (
        <button className="grow w-full h-full flex items-center justify-center text-center font-main rounded-lg text-3xl bg-button-bg text-button-text max-w-81.25 max-h-17.75 cursor-pointer"
                {...props}
        />
    );
}