import CollectionLayout from "../../Common Components/CollectionsLayOut/CollectionsLayout"
import styles from "./WomenCollections.module.css"
import Products from "../../json/WomenCollections.json"

export default function WomenCollections () {

    return (
        <>
        <div className= {styles.wrapper}>
        <div className={styles.offerWrapper}>
          <h6> Enjoy 10% Off On The Nike App. Use: APP10 </h6>
        </div>
        <CollectionLayout
          collections={Products}
          collectionType="WomenCollections"
        />
        </div>
        </>
    )
}