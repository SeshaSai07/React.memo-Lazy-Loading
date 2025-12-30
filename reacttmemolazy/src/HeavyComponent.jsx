import React from "react";
const HeavyComponent = () => {
    let total = 0;
    for (let i = 0; i < 100000000; i++) {
        total += i;
    }
    return (
        <div style={{padding: "20px", border: "2px soild black"}}>
            <h3>Heavy Component</h3>
            <p>This component should render only once.</p>
        </div>
    );
};
export default React.memo(HeavyComponent);