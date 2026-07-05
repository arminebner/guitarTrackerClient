import * as React from "react";
import useSecuredAxiosInstance from "../../hooks/useSecuredAxiosInstance.tsx";

const ProductForm = () => {
    const CREATE_PRODUCT_URL = '/api/products';
    const securedAxios = useSecuredAxiosInstance()

    const handleFormSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        
        try {
            await securedAxios.post(CREATE_PRODUCT_URL, {
                    title: (event.target.productName).value,
                    storeName: (event.target.storeName).value,
                    productUrl: (event.target.productUrl).value,
                    priceSelector: (event.target.priceSelector).value
                },
            )
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <>
            <h2>Product Form</h2>
            <form onSubmit={handleFormSubmit}>
                <label htmlFor="productName">Product Name</label>
                <input type="text" id="productName" name="productName"/>

                <label htmlFor="storeName">Store Name</label>
                <input type="text" id="storeName" name="storeName"/>

                <label htmlFor="productUrl">Product URL</label>
                <input type="text" id="productUrl" name="productUrl"/>

                <label htmlFor="priceSelector">Price Selector</label>
                <input type="text" id="priceSelector" name="priceSelector"/>

                <button>Create Product</button>
            </form>
        </>
    )
}

export {ProductForm}