
import { useState } from "react";

function ProfileForm({ initialProfile, onSave }) {
  const [age, setAge] = useState(initialProfile?.age ?? "");

  // Convert existing centimetres into feet and inches
  const existingHeight = initialProfile?.height
    ? Math.round(Number(initialProfile.height) / 2.54)
    : null;

  const [feet, setFeet] = useState(
    initialProfile?.heightFeet ?? (
      existingHeight !== null ? Math.floor(existingHeight / 12) : ""
    )
  );

  const [inches, setInches] = useState(
    initialProfile?.heightInches ?? (
      existingHeight !== null ? existingHeight % 12 : ""
    )
  );

  // Convert existing kilograms into pounds
  const [weight, setWeight] = useState(
    initialProfile?.weight == null
      ? ""
      : initialProfile?.weightUnit === "lbs"
        ? initialProfile.weight
        : (Number(initialProfile.weight) * 2.20462).toFixed(1)
  );

  const [fitnessGoal, setFitnessGoal] = useState(
    initialProfile?.fitnessGoal ?? "Build muscle"
  );

  function handleSubmit(event) {
    event.preventDefault();

    const profileData = {
      age: age === "" ? null : Number(age),
      heightFeet: feet === "" ? null : Number(feet),
      heightInches: inches === "" ? null : Number(inches),
      weight: weight === "" ? null : Number(weight),
      weightUnit: "lbs",
      fitnessGoal,
    };

    onSave(profileData);
  }

  return (
    <div className="profile-form-container">
      <h2>My Fitness Profile</h2>
      <p>Enter your details to personalize your fitness tracking.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            type="number"
            min="1"
            max="120"
            value={age}
            onChange={(event) => setAge(event.target.value)}
            placeholder="Enter your age"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="feet">Height (ft)</label>
            <input
              id="feet"
              type="number"
              min="0"
              max="8"
              value={feet}
              onChange={(event) => setFeet(event.target.value)}
              placeholder="5"
            />
          </div>

          <div className="form-group">
            <label htmlFor="inches">Height (in)</label>
            <input
              id="inches"
              type="number"
              min="0"
              max="11"
              value={inches}
              onChange={(event) => setInches(event.target.value)}
              placeholder="10"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="weight">Weight (lbs)</label>
          <input
            id="weight"
            type="number"
            min="1"
            step="0.1"
            value={weight}
            onChange={(event) => setWeight(event.target.value)}
            placeholder="Enter your weight in lbs"
          />
        </div>

        <div className="form-group">
          <label htmlFor="fitnessGoal">Fitness Goal</label>
          <select
            id="fitnessGoal"
            value={fitnessGoal}
            onChange={(event) => setFitnessGoal(event.target.value)}
          >
            <option value="Build muscle">Build muscle</option>
            <option value="Lose weight">Lose weight</option>
            <option value="Improve endurance">Improve endurance</option>
            <option value="Maintain fitness">Maintain fitness</option>
            <option value="Improve overall health">Improve overall health</option>
          </select>
        </div>

        <button type="submit">Save Profile</button>
      </form>
    </div>
  );
}

export default ProfileForm;
