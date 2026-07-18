import bannerVideo from '../../../public/Videos/Nike.mp4'
import Featured from '../Featured/Featured';
import styles from '../HeroBanner/HeroBanner.module.css'
import Trending from '../Trending/Trending';

export default function Hero() {
  return (
    <>
    <div className={styles.videoWrapper}>
    <video src= {bannerVideo} 
        controls 
        autoPlay
        muted
        loop
        playsInline className= {styles.bannerVideo} />

        <h1>Full HorsePower</h1>
        <p>Some Overthink.Some Make History</p>
    </div>
      
      
      <Featured />
      <Trending />
    </>
  );
}
