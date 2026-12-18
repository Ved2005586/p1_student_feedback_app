import { initializeApp } from "firebase/app";
import {getDatabase} from "firebase/database"

const firebaseConfig = {
	apiKey: "AIzaSyBlKQKYHXT_WmNTbOW9gcgdWAR9Pec9ZLg",
  	authDomain: "successstory-d6af6.firebaseapp.com",
  	databaseURL: "https://successstory-d6af6-default-rtdb.firebaseio.com",
  	projectId: "successstory-d6af6",
  	storageBucket: "successstory-d6af6.firebasestorage.app",
  	messagingSenderId: "352678142620",
  	appId: "1:352678142620:web:20a84dc379371718ec8359"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
export default db;