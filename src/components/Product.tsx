import type { JSX } from 'react';
import type { DataObject } from '../types/DataObject.type';

type ItemProps = {
  item: DataObject;
};

const Product = (props: ItemProps): JSX.Element | undefined => {
    const product: DataObject = props.item;
    
    if (!product) {
    return;
    }

    let stock: string;

    if (!product.quantity || product.quantity <= 10) {
        stock = 'stock-low';
    } else if (product.quantity <= 20) {
        stock = 'stock-medium';
    } else {
        stock = 'stock-high';
    }
    
    let priceString: string;
    if (!product.price) {
        priceString = '';
    } 
    if (product.currency_code === 'USD') {
        priceString = '$' + product.price;
    } else if (product.currency_code === 'GBP') {
        priceString = '£' + product.price;    
    } else {
        priceString = 'CAD ' +  product.price;
    }
    
    let title: string = product.title ? product.title : '';
    if (title.length > 50) {
        title = title.substring(0, 50) + '...';
    }
    
    return (
    <div className='product'>
      <div className='product-image'>
          <img
            src={!product.MainImage ? '' : product.MainImage.url_570xN}
            alt={product.listing_id.toString()}
          />
      </div>
      <div className='product-card'>
        <h3 className='product-title'>{title}</h3>
        <div className='product-container'>
            <div className='product-price'>{priceString}</div>
            <span className={'stock-badge' + ' ' + stock}>
                {product.quantity ?? product.quantity} left
            </span>
        </div>
      </div>
    </div>
  );
};

export default Product;