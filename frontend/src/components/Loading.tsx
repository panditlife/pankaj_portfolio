function Loading() {

    return (
        <div
            role="status"
            className="min-h-[60vh] flex
                       flex-col items-center
                       justify-center gap-4"
        >

            <div
                className="w-10 h-10 border-4
                           border-slate-800
                           border-t-cyan-400
                           rounded-full animate-spin
                           motion-reduce:animate-none"
            />

            <p className="text-slate-400">
                Loading...
            </p>

        </div>
    )
}

export default Loading