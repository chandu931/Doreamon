//! store the baseURL
import axios from "axios";//? imported axios library

let Api=axios.create({
  baseURL: "http://localhost:4000",
});

export default Api