import React, {useState,useEffect} from "react";
 import { Link } from "react-router-dom";
import axios from "axios";
const Orders = () => {

  const [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3002/allOrders").then((res) => {
      setAllOrders(res.data);
    });
  }, []);
 if (!allOrders.length){
  return (
     <div className="orders">
      <div className="no-orders">
        <p>You haven't placed any orders today</p>

        <Link to={"/dash"} className="btn">
          Get started
        </Link>
      </div>
    </div>
  );
}
else{

  return (
     <>
        <h3 className="title"> Orders ({allOrders.length})</h3>

        <div className="order-table">
            <table>
                <tr>
                    <th>Product</th>
                    <th>Qty</th>   
                    <th>Price</th>
                    <th>Mode</th>
                    
                </tr>

                { allOrders.map((stock, index) => {
                
              return (
                    <tr key={(index)}>
                    <td>{stock.name}</td>
                    <td>{stock.qty}</td>
                    <td>{stock.price}</td>
                    <td>{stock.mode}</td>
                    </tr>
                );
                })};
            </table>
        </div>
        </>
  )
}
}
export default Orders;



//    if (allOrders.length){
//   return (
//      <div className="orders">
//       <div className="no-orders">
//         <p>You haven't placed any orders today</p>

//         <Link to={"/"} className="btn">
//           Get started
//         </Link>
//       </div>
//     </div>
//   );
// }
// else