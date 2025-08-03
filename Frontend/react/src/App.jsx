import { useState, useRef } from 'react';
import axios from 'axios';

function App() {
  const [type, setType] = useState('email');
  const [subject, setSubject] = useState('');
  const [text, setText] = useState('');
  const [data, setData] = useState([]);
  const [delayDays, setDelayDays] = useState(1);
  const [openModel, setOpenModel] = useState(false);
  const [email, setEmail] = useState('');

  const [result, setResult] = useState('Running');
  const campaignIdRef = useRef();

  const handleChange = (e) => {
    setType(e.target.value);
  };

  const handlecampaign = async () => {
    if (data.length === 0) {
      alert('Please add at least one step to the sequence.');
      return;
    }
    setOpenModel(true);
    //ading sequence
    const campaign = await axios.post(
      'https://assignment-email-marketing.onrender.com/campaign',
      {
        name: `campaign_${Date.now()}`,
      }
    );

    campaignIdRef.current = campaign.data.data._id;

    const payload = {
      campaignId: campaignIdRef.current,
      sequence: data,
    };

    console.log('Sending payload', payload);
    await axios.post(
      'https://assignment-email-marketing.onrender.com/sequence',
      {
        sequence: data,
        campaignId: campaignIdRef.current,
      }
    );
  };

  const start = async () => {
    const result = await axios.post(
      `https://assignment-email-marketing.onrender.com/execute/${campaignIdRef.current}`
    );

    alert('campaign start');
    setOpenModel(false);
  };

  return (
    <div className="relative">
      <div>
        <label htmlFor="stepType">Step Type: </label>
        <select id="stepType" value={type} onChange={handleChange}>
          <option value="">-- Select Step Type --</option>
          <option value="email">Email</option>
          <option value="delay">Delay</option>
        </select>
      </div>
      <div>
        {type === 'email' ? (
          <div>
            <label>Subject : </label>
            <textarea
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            ></textarea>
            <br></br>
            <label>Text : </label>
            <textarea
              type="textarea"
              placeholder="Text"
              value={text}
              onChange={(e) => setText(e.target.value)}
            ></textarea>
            <br></br>
            <button
              onClick={() => {
                setData((prev) => [
                  ...prev,
                  { stepType: 'email', mailSubject: subject, mailText: text },
                ]);
                setSubject('');
                setText('');
              }}
            >
              Add
            </button>
          </div>
        ) : (
          <div>
            <label>Delay In Days : </label>
            <input
              type="number"
              placeholder="1"
              value={delayDays}
              onChange={(e) => setDelayDays(e.target.value)}
            ></input>
            <br></br>
            <button
              onClick={() => {
                setData((prev) => [
                  ...prev,
                  { stepType: 'delay', delayTime: delayDays },
                ]);
                setDelayDays(1);
              }}
            >
              Add
            </button>
          </div>
        )}
      </div>
      {data.length >= 1 && (
        <div>
          <p>Order : </p>
          <ol type="1">
            {data.map((ele, idx) => (
              <li key={idx}>
                {ele.mailSubject && (
                  <>
                    <h4>Email Subject: {ele.mailSubject}</h4>
                    <p>Text: {ele.mailText}</p>
                  </>
                )}
                {ele.delayTime && <p> Delay: {ele.delayTime} day(s)</p>}
              </li>
            ))}
          </ol>
        </div>
      )}
      <div>
        <button disabled={data.length <= 0} onClick={() => handlecampaign()}>
          Start campaign
        </button>
      </div>
      {openModel && (
        <div className="fixed w-full inset-0 bg-black/30 ">
          <div className="bg-white w-[500px] p-6 rounded shadow-lg absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            ></input>
            <button
              onClick={async () => {
                const user = await axios.post(
                  'https://assignment-email-marketing.onrender.com/user',
                  {
                    mail: email,
                    campaignId: campaignIdRef.current,
                  }
                );
                setEmail('');
              }}
            >
              Add
            </button>
            <button onClick={() => start()}>Start campaign</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
