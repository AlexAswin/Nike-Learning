import Card from '../../Common Components/Card/Card'
import styles from './Trending.module.css'
import trendingOne from '../../assets/Trending/Trending-1.png'
import trendingTwo from '../../assets/Trending/Trending-2.png'
import trendingThree from '../../assets/Trending/Trending-3.png'
import BrandLogo from '../../assets/BrandLogo/NikeLogo.png'


export default function Trending () {
    return (
        <>
        <div className={styles.wrapper}>
        <div className={styles.headingWrapper}>
            <img src={BrandLogo} alt="" />
            <h1>It's Better On The Nike App</h1></div>
        <div className={styles.cardWrapper}>
        <Card btnType= 'Secondary' label='Shop' cardHeading= 'Built On 3000s Energy' imgUrl={trendingOne}/>
        <Card btnType= 'Secondary' label='Shop' cardHeading= 'Looks of Jordan' imgUrl={trendingTwo}/>
        <Card btnType= 'Secondary' label='Shop' cardHeading= 'Lock it in' imgUrl={trendingThree}/>
        </div>
        
        </div>
        
        </>
    )
}