import { useState } from 'react'

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts'

function LinearRegression() {

    const [slope, setSlope] = useState(2)
    const [intercept, setIntercept] = useState(3)

    const data = Array.from(
        { length: 11 },
        (_, x) => ({
            x,
            y: slope * x + intercept
        })
    )

    return (
        <section className="px-8 md:px-24 py-16">

            <h1 className="text-4xl font-bold mb-4">
                Linear Regression Visualizer
            </h1>

            <p className="text-slate-400 mb-8">
                Explore how slope and intercept affect a linear model.
            </p>

            <div className="bg-slate-900 rounded-xl p-6 mb-6">

                <p className="text-2xl text-cyan-400 mb-6">
                    y = {slope}x + ({intercept})
                </p>

                <label htmlFor="slope">
                    Slope: {slope}
                </label>

                <input
                    id="slope"
                    type="range"
                    min="-5"
                    max="5"
                    step="0.5"
                    value={slope}
                    onChange={e =>
                        setSlope(Number(e.target.value))
                    }
                    className="w-full block mb-6"
                />

                <label htmlFor="intercept">
                    Intercept: {intercept}
                </label>

                <input
                    id="intercept"
                    type="range"
                    min="-10"
                    max="10"
                    step="1"
                    value={intercept}
                    onChange={e =>
                        setIntercept(Number(e.target.value))
                    }
                    className="w-full block"
                />

            </div>

            <div className="bg-slate-900 rounded-xl p-6 h-96">

                <ResponsiveContainer width="100%" height="100%">

                    <LineChart data={data}>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#334155"
                        />

                        <XAxis dataKey="x" />

                        <YAxis domain={[-60, 60]} />

                        <Tooltip />

                        <Line
                            type="linear"
                            dataKey="y"
                            stroke="#22d3ee"
                            strokeWidth={3}
                        />

                    </LineChart>

                </ResponsiveContainer>

            </div>

        </section>
    )
}

export default LinearRegression