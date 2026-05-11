import React from "react";

const Navbar = () => {
	return (
		<nav className="navbar navbar-expand-lg navbar-dark bg-dark">
			<div className="container">
				<a className="navbar-brand" href="#">
					FeedLot PR
				</a>

				<button
					className="navbar-toggler"
					type="button"
					data-bs-toggle="collapse"
					data-bs-target="#navbarNav">
					<span className="navbar-toggler-icon"></span>
				</button>

				<div className="collapse navbar-collapse" id="navbarNav">
					<ul className="navbar-nav ms-auto">
						<li className="nav-item">
							<a className="nav-link active" href="#">
								Home
							</a>
						</li>

						<li className="nav-item">
							<a className="nav-link" href="#">
								Services
							</a>
						</li>

						<li className="nav-item">
							<a className="nav-link" href="#">
								About
							</a>
						</li>

						<li className="nav-item">
							<a className="nav-link" href="#">
								Contact
							</a>
						</li>
					</ul>
				</div>
			</div>
		</nav>
	);
};

const Jumbotron = () => {
	return (
		<div className="container mt-4">
			<div
				className="p-5 rounded text-white"
				style={{
					backgroundImage:
						"linear-gradient(rgba(0, 0, 0, 0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80')",
					backgroundSize: "cover",
					backgroundPosition: "center"
				}}>
				<h1 className="display-4 fw-bold">
					FeedLot Beef Production
				</h1>

				<p className="lead">
					Modern cattle feeding systems focused on nutrition,
					animal care and quality beef production for the market.
				</p>

				<button className="btn btn-primary btn-lg">
					Learn More
				</button>
			</div>
		</div>
	);
};

const Card = props => {
	return (
		<div className="col-md-3 mb-4">
			<div className="card h-100 text-center">
				<img
					src={props.image}
					className="card-img-top"
					alt="feedlot"
				/>

				<div className="card-body">
					<h5 className="card-title">{props.title}</h5>

					<p className="card-text">{props.text}</p>
				</div>

				<div className="card-footer">
					<button className="btn btn-primary">
						More Info
					</button>
				</div>
			</div>
		</div>
	);
};

const Footer = () => {
	return (
		<footer className="bg-dark text-white text-center p-4 mt-4">
			Copyright © FeedLot PR 2026
		</footer>
	);
};

const Home = () => {
	const cards = [
		{
			title: "Balanced Nutrition",
			text:
				"Cattle receive balanced feed rations with grains, fiber and minerals for healthy growth.",
			image:
				"https://images.unsplash.com/photo-1610359797625-64f9f083cf99?w=800&auto=format&fit=crop&q=60"
		},
		{
			title: "Animal Care",
			text:
				"Daily monitoring helps maintain animal comfort, water access and clean facilities.",
			image:
				"https://images.unsplash.com/photo-1454179083322-198bb4daae41?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmVjZXJyb3xlbnwwfHwwfHx8MA%3D%3D"
		},
		{
			title: "Efficient Growth",
			text:
				"Feedlot systems are designed to improve weight gain in a controlled environment.",
			image:
				"https://plus.unsplash.com/premium_photo-1667566903049-c48abf0a2414?w=800&auto=format&fit=crop&q=60"
		},
		{
			title: "Quality Beef",
			text:
				"Final production aims to deliver consistent beef quality for consumers.",
			image:
				"https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=500&q=80"
		}
	];

	return (
		<div>
			<Navbar />
			<Jumbotron />

			<div className="container mt-4">
				<div className="row">
					{cards.map((item, index) => {
						return (
							<Card
								key={index}
								title={item.title}
								text={item.text}
								image={item.image}
							/>
						);
					})}
				</div>
			</div>

			<Footer />
			
		</div>
	);
};

export default Home;