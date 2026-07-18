import CollectionLayout from "../../Common Components/CollectionsLayOut/CollectionsLayout";
import Products from "../../json/MenCollections.json";
import styles from "./MenCollections.module.css"

export default function MenCollections() {
  return (
    <>
      <div className= {styles.wrapper}>
        <div className={styles.offerWrapper}>
          <h6> Enjoy 10% Off On The Nike App. Use: APP10 </h6>
        </div>
        <CollectionLayout
          collections={Products}
          collectionType="MenCollections"
        />
        </div>
    </>
  );
}
