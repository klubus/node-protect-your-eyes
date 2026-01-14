import React from 'react';
import { render } from 'react-dom';
import { useState, useMemo } from 'react';

const App = () => {
  const [status, setStatus] = useState('off');
  const [time, setTime] = useState(0);
  const [timer, setTimer] = useState(null);

  const playBell = () => {
    const bellAudio = new Audio('./sounds/bell.wav');
    bellAudio.play();
  };

  const formattedTime = useMemo(() => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(
      2,
      '0'
    )}`;
  }, [time]);

  const startTimer = () => {
    setTime(1200);
    setStatus('work');

    const id = setInterval(() => {
      setTime((prevTime) => {
        if (prevTime <= 0) {
          setStatus((prevStatus) => {
            if (prevStatus === 'work') {
              playBell();
              setTime(20);
              return 'rest';
            } else {
              playBell();
              setTime(1200);
              return 'work';
            }
          });
          bellAudio.play();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    setTimer(id);
  };

  const stopTimer = () => {
    if (timer) {
      clearInterval(timer);
    }
    setTimer(null);
    setTime(0);
    setStatus('off');
  };

  const closeApp = () => {
    window.close();
  };

  return (
    <div>
      <h1>Protect your eyes</h1>
      {status === 'off' && (
        <div>
          <p>
            According to optometrists in order to save your eyes, you should
            follow the 20/20/20. It means you should to rest your eyes every 20
            minutes for 20 seconds by looking more than 20 feet away.
          </p>
          <p>
            This app will help you track your time and inform you when it's time
            to rest.
          </p>
        </div>
      )}
      {status === 'work' && <img src="./images/work.png" />}
      {status === 'rest' && <img src="./images/rest.png" />}
      {status !== 'off' && <div className="timer">{formattedTime}</div>}
      {status === 'off' && (
        <button className="btn" onClick={startTimer}>
          Start
        </button>
      )}
      {status !== 'off' && (
        <button className="btn" onClick={stopTimer}>
          Stop
        </button>
      )}
      <button className="btn btn-close" onClick={closeApp}>
        X
      </button>
    </div>
  );
};

render(<App />, document.querySelector('#app'));
