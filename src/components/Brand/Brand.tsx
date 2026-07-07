import brandIcon from '../../assets/popChoiceIcon.svg'
import './Brand.css'

export function Icon(){
    return (
        <img src={brandIcon} alt="brandIcon" className="icon" width="99" height="108" />
    );
}

function Title() {
    return (
        <p className='title'>PopChoice</p>
    );
}

export default function Brand(){
    return (
        <div className='brand'>
            <Icon/>
            <Title/>
        </div>
    )
}