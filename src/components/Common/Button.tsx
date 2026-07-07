import type {ComponentProps} from "react";

export default function Button(props: ComponentProps<"button">) {
    return (
        <button className="w-full max-w-81.25 h-[clamp(3rem,8vh,4.4375rem)] flex items-center justify-center text-center font-main rounded-lg text-3xl bg-button-bg text-button-text cursor-pointer"
                {...props}
        />
    );
}