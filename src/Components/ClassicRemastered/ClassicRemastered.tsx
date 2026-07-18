import CollectionLayout from "../../Common Components/CollectionsLayOut/CollectionsLayout"
import Products from "../../json/ClassicRemastered.json"

export default function ClassicRemastered () {
    return (
        <>
        <CollectionLayout collections={Products} collectionType = 'ClassicRemastered'/>
        </>
    )
}