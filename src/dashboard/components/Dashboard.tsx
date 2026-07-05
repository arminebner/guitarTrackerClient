import {ProductForm} from "./ProductForm.tsx";
import {Logout} from "../../authentication/components/Logout.tsx";

export const Dashboard = () => {

    return (
        <>
            <h1>Tracker Dashboard</h1>
            <ProductForm/>
            <Logout/>
        </>
    )
}