const App = () => {
  // Click event
  const handleClick = () => {
    alert('Hello! You clicked the button 👋');
  };

  // Change event
  const handleChange = (event) => {
    const value = event.target.value;
    console.log(value);

    if (value === 'secretcodeunlocked') {
      alert('🔓 Secret unlocked: React is awesome!');
    }
  };

  // Submit event
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.target;
    const { name, email, message, submitBtn } = form.elements;

    // Bonus: disable the button straight away
    submitBtn.disabled = true;

    const values = {
      name: name.value.trim(),
      email: email.value.trim(),
      message: message.value.trim(),
    };

    // Validation
    const errors = [];

    if (!values.name) {
      errors.push('Name is required.');
    } else if (values.name.length < 2) {
      errors.push('Name must be at least 2 characters long.');
    }

    if (!values.email) {
      errors.push('Email is required.');
    } else if (!values.email.includes('@')) {
      errors.push('Email must include the @ character.');
    }

    if (!values.message) {
      errors.push('Message is required.');
    } else if (values.message.length < 5) {
      errors.push('Message must be at least 5 characters long.');
    }

    if (errors.length > 0) {
      alert(`Please fix the following:\n\n- ${errors.join('\n- ')}`);
      submitBtn.disabled = false; // re-enable so the user can try again
      return;
    }

    console.log(values);
    alert('Thanks for completing the survey!');
    form.reset();

    // Simulate processing: re-enable after 3 seconds
    setTimeout(() => {
      submitBtn.disabled = false;
    }, 3000);
  };

  return (
    <main className="app">
      <section className="panel">
        <h2>Click Event</h2>
        <button type="button" className="btn" onClick={handleClick}>
          Click me
        </button>
      </section>

      <section className="panel">
        <h2>Change Event</h2>
        <label className="field">
          <span>Type something (try the secret code…)</span>
          <input type="text" onChange={handleChange} placeholder="Type here" />
        </label>
      </section>

      <section className="panel">
        <h2>Mini Survey</h2>
        {/* noValidate turns off the browser's own validation so ours runs */}
        <form className="survey" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" placeholder="Your name" />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="text" placeholder="you@example.com" />
          </div>

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="4" placeholder="Your message" />
          </div>

          <button type="submit" name="submitBtn" className="btn">
            Submit
          </button>
        </form>
      </section>
    </main>
  );
};

export default App;
