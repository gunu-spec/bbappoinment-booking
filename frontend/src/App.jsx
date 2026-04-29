import React, { useState, useEffect } from 'react'
import './index.css'

function App() {
  var [apts, setApts] = useState([])
    var [frm, setFrm] = useState({
      cName: '',
        dt: '',
      tm: '',
        srv: ''
    })

  var srvs = [
      'General Physician',
    'Haircut & Styling',
      'Financial Consultation',
    'Dental Checkup'
  ]

    useEffect(function() {
      getApts()
    }, [])

  async function getApts() {
      try {
        var res = await fetch('http://localhost:5000/api/appointments')
          var d = await res.json()
        setApts(d)
      } catch (e) {
          console.log(e)
      }
  }

    function chg(e) {
      setFrm({ ...frm, [e.target.name]: e.target.value })
    }

  async function sub(e) {
      e.preventDefault()
        try {
          var res = await fetch('http://localhost:5000/api/appointments', {
              method: 'POST',
            headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(frm)
          })
            if (res.ok) {
              var nApt = await res.json()
                
              var nArr = [];
                for(var i=0; i<apts.length; i++) { nArr.push(apts[i]) }
              nArr.push(nApt)
                
              setApts(nArr)
                setFrm({ cName: '', dt: '', tm: '', srv: '' })
            }
        } catch (err) {
            console.log(err)
        }
    }

    return (
      <div className="wrp">
        <header className="hdr">
      <h1>Appointment Booking</h1>
        <p>Schedule your appointment easily</p>
      </header>

      <div className="cnt">
        <div className="b-sec">
      <div className="s-pnl">
        <h2>Available Services</h2>
      <ul>
        {srvs.map(function(s, idx) {
            return <li key={idx}>{s}</li>
        })}
      </ul>
        </div>

      <div className="f-pnl">
        <h2>Book an Appointment</h2>
      <form onSubmit={sub}>
        <div className="f-grp">
      <label>Customer Name</label>
        <input type="text" name="cName" value={frm.cName} onChange={chg} required />
      </div>
        <div className="f-grp">
      <label>Date</label>
        <input type="date" name="dt" value={frm.dt} onChange={chg} required />
      </div>
        <div className="f-grp">
      <label>Time</label>
        <input type="time" name="tm" value={frm.tm} onChange={chg} required />
      </div>
        <div className="f-grp">
      <label>Service</label>
        <select name="srv" value={frm.srv} onChange={chg} required>
      <option value="">Select a service</option>
        {srvs.map(function(s, idx) {
            return <option key={idx} value={s}>{s}</option>
        })}
      </select>
        </div>
      <button type="submit" className="s-btn">Book Appointment</button>
        </form>
      </div>
        </div>

      <div className="d-sec">
        <h2>Booked Appointments</h2>
      <div className="a-grd">
        {apts.length === 0 ? (
            <p className="emp">No appointments booked yet.</p>
        ) : (
            apts.map(function(a) {
              return (
                  <div className="a-crd" key={a._id}>
                <div className="c-hdr">
                  <span className="s-bdg">{a.srv}</span>
                <span className="dt-txt">{a.dt}</span>
                  </div>
                <div className="c-bdy">
                  <h3>{a.cName}</h3>
                <p className="tm-txt">{a.tm}</p>
                  </div>
                </div>
              )
            })
        )}
      </div>
        </div>
      </div>

      <footer className="ftr">
        made by Atharva Zope(123B1D067)
      </footer>
        </div>
    )
}

export default App