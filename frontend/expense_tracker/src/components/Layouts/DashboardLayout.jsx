import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import Navbar from "./Navbar";
import SideMenu from "./SideMenu";


const DashboardLayout = ({ children, activeMenu }) => {
	const { user } = useContext(UserContext);

	return (
		<div>
			<Navbar activeMenu={activeMenu} />

			{user && (
				<div className="flex">
					<div className="max-[1080px]:hidden">
						<SideMenu activeMenu={activeMenu} />
					</div>

					<div className="grow mx-5">{children}</div>
				</div>
			)}

			<footer className="w-full mt-0.5 border-t border-white/10 backdrop-blur-md bg-white/5">
				<div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-center">
					<p className="text-sm text-gray-400">
						© 2026 AI Expense Tracker. All rights reserved.
					</p>
				</div>
			</footer>

		</div>
	);
};

export default DashboardLayout;
