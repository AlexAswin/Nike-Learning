import styles from './Featured.module.css'
import featureImageOne from '../../assets/Featured/NikeFeatured-1.png'
import featureImageTwo from '../../assets/Featured/NikeFeatured.png'
import Button from '../../Common Components/Button/Button'
import { useNavigate } from 'react-router-dom';


export default function Featured () {
    
    const navigate = useNavigate();
    function getClassicCollections(category) {
        navigate(`/${category}`);
    }
    return (
        <>
        <div className= {styles.wrapper}>
            <div className= {styles.leftContainer} onClick={() => getClassicCollections('ClassicRemastered')}>
                <img src= {featureImageOne } alt="featuredImage" />
                <h1>Classic, Remastered</h1>
                <Button BtnType= 'Secondary' >Shop</Button>

            </div>
            <div className= {styles.rightContainer}>
                <img src= {featureImageTwo} alt="featuredImage" />
                <h1>A Split-Toe Icon</h1>
                <Button BtnType= 'Primary' >Shop</Button>

            </div>
        </div>
        </>
    )
}