import axios from "axios";

export const getProducts = () =>
  axios.get("https://fakestoreapi.com/products");

export const getProductById = (id) =>
  axios.get(`https://fakestoreapi.com/products/${id}`);

export const getUsers = () =>
  axios.get("https://jsonplaceholder.typicode.com/users");

export const getUserById = (id) =>
  axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);