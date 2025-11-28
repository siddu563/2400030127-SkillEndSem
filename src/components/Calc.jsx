import React, { useState } from 'react'

const Calc = () => {
  const [value, setValue] = useState('');

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1 style={{ color: 'red', backgroundColor: 'yellow', textAlign: 'center' }}>
        Basic Calc Application
      </h1>

      <form>
        <fieldset
          style={{
            display: "inline-block",
            padding: "20px 30px",
            border: "3px solid black",
            borderRadius: "10px",
            backgroundColor: "#f9f9f9",
            boxShadow: "5px 5px 15px rgba(0,0,0,0.3)"
          }}
        >
          <legend style={{ fontWeight: "bold", fontSize: "18px" }}>Calculator</legend>

          <div>
            <input
              type="text"
              value={value}
              readOnly
              style={{
                width: "250px",
                height: "40px",
                fontSize: "20px",
                textAlign: "right",
                marginBottom: "15px",
                border: "2px solid gray",
                borderRadius: "5px"
              }}
            />
          </div>

          <div>
            <input type="button" value="AC" onClick={() => setValue('')} /> &nbsp;
            <input type="button" value="DEL" onClick={() => setValue(value.slice(0, -1))} /> &nbsp;
            <input type="button" value="." onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input type="button" value="/" onClick={e => setValue(value + e.target.value)} /> &nbsp;
          </div>

          <div>
            <input type="button" value="7" onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input type="button" value="8" onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input type="button" value="9" onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input type="button" value="*" onClick={e => setValue(value + e.target.value)} /> &nbsp;
          </div>

          <div>
            <input type="button" value="4" onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input type="button" value="5" onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input type="button" value="6" onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input type="button" value="+" onClick={e => setValue(value + e.target.value)} /> &nbsp;
          </div>

          <div>
            <input type="button" value="1" onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input type="button" value="2" onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input type="button" value="3" onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input type="button" value="-" onClick={e => setValue(value + e.target.value)} /> &nbsp;
          </div>

          <div>
            <input type="button" value="000" onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input type="button" value="00" onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input type="button" value="0" onClick={e => setValue(value + e.target.value)} /> &nbsp;
            <input
              type="button"
              value="="
              onClick={() => {
                try {
                  setValue(eval(value).toString());
                } catch {
                  setValue("Error");
                }
              }}
            /> &nbsp;
          </div>
        </fieldset>
      </form>
    </div>
  )
}

export default Calc;
