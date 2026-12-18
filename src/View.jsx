import { useState, useEffect } from "react";
import { onValue, ref } from "firebase/database";
import db from "./Firebase.jsx";

function View()
{
	const [info, setInfo] = useState([]);

	useEffect( () => {
		let r = ref(db, "sf");

		onValue(r, (ss) => {
			let data = ss.val();
			console.log(data);
			if (data === null)
			{
				setInfo([]);
			}
			else
			{
				let arr = Object.values(data);
				console.log(arr);
				setInfo(arr);
			}
		});
	}, []);

	return(
	<>
		<h1> View Student Feedback's </h1>
		<table border={3}>
			<thead>
				<tr>
					<th> Name </th>
					<th> Course </th>
					<th> Rating </th>
					<th> Feedback </th>
				</tr>
			</thead>
			<tbody>
			{
				info.map( (e, index) => (
					<tr key={index}>
						<td> { e.name } </td>
						<td> { e.course } </td>
						<td> { "★".repeat(e.rating) } </td>
						<td> { e.feedback } </td>
					</tr>
				))
			}
			</tbody>
		</table>
	</>
	);
}
export default View;