import styles from './Button.module.css'


interface ButtonProps {
    label?: string;    
    BtnType: string;     
    children?: React.ReactNode;
  }

export default function Button ({label, BtnType, children}: ButtonProps ) {
    return (
        <>
          <button className={styles[BtnType]}>{children || label}</button>
        </>
    )
}