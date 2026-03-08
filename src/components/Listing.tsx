import type { ListingProps } from "../types/ListingProp.type";
import type { DataObject } from "../types/DataObject.type";
import Product from "../components/Product";
import type { JSX } from "react";

const Listing = (props: ListingProps<DataObject>): JSX.Element => {

    const items: Array<DataObject> | [] = props.items

    return (
        <div className="product-info">{
            items.map((item: DataObject): JSX.Element => (
                <Product key={item.listing_id} item={item} />
            ))
        }</div>
    )
}

export default Listing