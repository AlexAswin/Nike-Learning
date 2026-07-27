import styles from './Button.module.css'


interface ButtonProps {
    label?: string;    
    BtnType: string;     
    children?: React.ReactNode;
    onClick? : () => void
  }

export default function Button ({label, BtnType, children, onClick}: ButtonProps ) {
    return (
        <>
          <button className={styles[BtnType]} onClick={onClick}>{children || label}</button>
        </>
    )
}