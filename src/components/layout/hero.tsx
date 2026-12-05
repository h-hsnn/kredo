import Heatwave from '../ui/Heatwave'

function Hero() {
    return (
        <div style={{ width: '100%', height: '600px', position: 'relative' }}>
            <Heatwave
                colors={["#2f5d95","#5584bf","#79aae8","#afc3db"]}
                source="bottom"
                spacing={0.8}
                spread={1.25}
                heat={1}
                speed={0.6}
                mouseInteraction={true}
                clickWave={true}
                stretch={1.23}
                fill={0.21}
                shimmer={0.15}
            />
            </div>
    )
}

export { Hero }