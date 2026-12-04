import ThemeToggle from "../ThemeToggle";

const Authlayout = ({ children }) => {
	return (
		<div className="min-h-screen w-full flex flex-col bg-white dark:bg-slate-900 transition-colors duration-300 px-6 sm:px-12 pt-8 pb-12">
			<div className="flex items-center justify-between">
				<h2 className="text-lg font-medium text-primary">
					Expense Tracker
				</h2>

				<ThemeToggle />
			</div>

			<div className="flex-1 flex items-center justify-center py-8">
				<div className="w-full max-w-md">
					{children}
				</div>
			</div>
		</div>
	);
};

export default Authlayout;