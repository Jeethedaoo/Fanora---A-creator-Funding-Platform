
export default function NotFound() {
    return (
        <div className="flex flex-col justify-center items-center h-screen bg-white text-black">
            <h1 className="text-8xl font-bold">404</h1>
            <h2 className="text-3xl font-semibold mt-4">
                Page Not Found
            </h2>
            <p className="text-gray-600 mt-2">
                Sorry, the page you are looking for does not exist.
            </p>
        </div>
    )
}
