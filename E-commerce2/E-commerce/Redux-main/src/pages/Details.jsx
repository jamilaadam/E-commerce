import { useParams } from "react-router-dom"

function Details({product}) {

    const {id} = useParams();
    return <>
    <h1>Details</h1>
    <div>
    </div>
    </>
}

export default Details