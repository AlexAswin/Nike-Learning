import styles from './Card.module.css'
import Button from '../Button/Button'

interface cardProps {
    cardHeading? : string,
    children? : string,
    label? : string,
    btnType? : string,
    imgUrl? : string,
    width? : any 
}

export default function Card ({cardHeading, children, label, btnType, imgUrl, width} : cardProps) {
    return (
        <>
        <div className={styles.wrapper} style={{ width: width ? width : '30%' }}>
            <img src={imgUrl} alt="" />
            <h1>{cardHeading}</h1>
            <Button BtnType= {btnType}>{children || label}</Button>
        </div>
        </>
    )
}