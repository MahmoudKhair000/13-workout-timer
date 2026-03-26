import { useState, memo, useEffect } from 'react';
import clickSound from './ClickSound.m4a';

function Calculator({ workouts, allowSound }) {
  const [number, setNumber] = useState(workouts.at(0).numExercises); //hook 1
  const [sets, setSets] = useState(3); //hook 2
  const [speed, setSpeed] = useState(90); //hook 3
  const [durationBreak, setDurationBreak] = useState(5); //hook 4
  const [duration, setDuration] = useState(0); //hook 5
  // const duration = (number * sets * speed) / 60 + (sets - 1) * durationBreak;
  const mins = Math.floor(duration);
  const seconds = (duration - mins) * 60;

  useEffect(() => {      //hook 6
    setDuration((number * sets * speed) / 60 + (sets - 1) * durationBreak);
  }, [number, sets, speed, durationBreak]);
  useEffect(() => {
    const playSound = function () {
      if (!allowSound) return;
      const sound = new Audio(clickSound);
      sound.play();
    }

    playSound();
  }, [duration, allowSound])
  // useEffect "Stale-Closure" Example - 
  useEffect(() => {
    /* ** Definition — "effect stale closure":

      - A stale closure in a React effect happens when the effect's callback closes over (captures) variables from an earlier render, but the effect's dependency array doesn't include those variables. The effect then reads or uses outdated values even after state or props have changed.
      - Why it happens: JavaScript closures capture the values that existed when the function was created. React only re-runs an effect when something in its dependency array changes. If a value used inside the effect isn’t listed as a dependency, the effect keeps seeing the old (stale) value.
      - Symptoms: effect logs or behavior showing old state/props, stale UI updates, or surprises like document.title showing previous values.
      
       ** How to fix:

      - Add the right dependencies to the useEffect dependency array.
      Or use refs for mutable values you don’t want triggering reruns.
      - Or split effects so each effect depends only on the values it needs.
      - Or use functional updates / setState callbacks where appropriate. */

    // console.log(duration, sets)
    document.title = `Your ${number}-exercise Workout`
  }, [
    number,
    // duration,
    // sets,
  ])

  function handleDurationDec() {
    setDuration(duration => (duration > 1 ? Math.ceil(duration) - 1 : 0));
  };
  function handleDurationInc() {
    setDuration(duration => Math.floor(duration) + 1);
  };

  return (
    <>
      <form>
        <div>
          <label>Type of workout</label>
          <select value={number} onChange={(e) => setNumber(+e.target.value)}>
            {workouts.map((workout) => (
              <option value={workout.numExercises} key={workout.name}>
                {workout.name} ({workout.numExercises} exercises)
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>How many sets?</label>
          <input
            type='range'
            min='1'
            max='5'
            value={sets}
            onChange={(e) => setSets(Number(e.target.value))}
          />
          <span>{sets}</span>
        </div>
        <div>
          <label>How fast are you?</label>
          <input
            type='range'
            min='30'
            max='180'
            step='30'
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
          <span>{speed} sec/exercise</span>
        </div>
        <div>
          <label>Break length</label>
          <input
            type='range'
            min='1'
            max='10'
            value={durationBreak}
            onChange={(e) => setDurationBreak(Number(e.target.value))}
          />
          <span>{durationBreak} minutes/break</span>
        </div>
      </form>
      <section>
        <button onClick={handleDurationDec}>–</button>
        <p>
          {mins < 10 && '0'}
          {mins}
          :
          {seconds < 10 && '0'}
          {seconds}
        </p>
        <button onClick={handleDurationInc}>+</button>
      </section>
    </>
  );
}

export default memo(Calculator);
