import brandIcon from '../assets/popChoiceIcon.svg'

export function Icon(){
    return (
        <img src={brandIcon}
             width="99"
             height="108"
             alt="brand Icon"
        />
    );
}

function Title() {
    return (
        <p className='text-5xl text-white'>PopChoice</p>
    );
}

export default function Brand(){
    return (
        <div className="flex flex-col items-center font-brand gap-4 pt-10">
            <Icon/>
            <Title/>
        </div>
    )
}
