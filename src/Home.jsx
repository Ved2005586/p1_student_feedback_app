import { useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import { set, ref } from "firebase/database";
import db from "./Firebase";

function Home()
{
	const rName = useRef();
	const rCourse = useRef();
	const rFeedback = useRef();

	const [name, setName] = useState("");
	const [course, setCourse] = useState("");
	const [rating, setRating] = useState(4);
	const [feedback, setFeedback] = useState("");
	const [msg, setMsg] = useState("");

	const hName = (event) => { setName(event.target.value); }
	const hCourse = (event) => { setCourse(event.target.value); }
	const hRating = (event) => { setRating(Number(event.target.value)); }
	const hFeedback = (event) => { setFeedback(event.target.value); }

	const save = (event) => {
		event.preventDefault();

		if (name === "")
		{
			toast.error("please enter name", { autoClose: 2000 });
			setMsg("");
			rName.current.focus();
			return;
		}

		if (course === "")
		{
			toast.error("please enter course name", { autoClose: 2000 });
			setMsg("");
			rCourse.current.focus();
			return;
		}

		if (feedback === "")
		{
			toast.error("please enter feedback", { autoClose: 2000 });
			setMsg("");
			rFeedback.current.focus();
			return;
		}

		let data = { name, course, rating, feedback };
		let node = name + " " + new Date().toString();
		let r = ref(db, "sf/" + node);
		set(r, data)
		.then(res => {
			setMsg("thank u for the feedback");
			setName("");
			setCourse("");
			setRating(4);
			setFeedback("");
			rName.current.focus();
		})
		.catch(err => {
			setMsg("issue " + err);
		});

	}

	return(
	<>
		<h1> Student Feedback </h1>
		<ToastContainer/>
		<div className="fc">
			<form onSubmit={ save }>
				<label> Name </label>
				<input type="text"
					placeholder="Enter Student Name"
					ref = { rName }
					onChange = { hName }
					value = { name }
				/>
				<br/><br/>
				<label> Course </label>
				<input type="text"
					placeholder="Enter Course Name"
					ref = { rCourse }
					onChange = { hCourse }
					value = { course }
				/>
				<br/><br/>
				<label> Select Rating </label>
				<input type="radio"	value="1"	checked = { rating === 1 }	onChange={ hRating }	/>1 ★
				<input type="radio"	value="2"	checked = { rating === 2 }	onChange={ hRating }	/>2 ★
				<input type="radio"	value="3"	checked = { rating === 3 }	onChange={ hRating }	/>3 ★
				<input type="radio"	value="4"	checked = { rating === 4 }	onChange={ hRating }	/>4 ★
				<input type="radio"	value="5"	checked = { rating === 5 }	onChange={ hRating }	/>5 ★
				<br/><br/>
				<label> Feedback </label>
				<br/>
				<textarea
					placeholder="Enter Feedback"
					rows={3}
					cols={30}
					ref = { rFeedback }
					onChange = { hFeedback }
					value = { feedback }
				></textarea>
				<br/><br/>
				<input type="submit"/>
			</form>
		</div>
		<h2> { msg } </h2>
	</>
	);
}
export default Home;