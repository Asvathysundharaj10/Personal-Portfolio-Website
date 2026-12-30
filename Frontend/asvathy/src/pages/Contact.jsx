
function Contact() {

  async function sendMessage(e) {
    e.preventDefault();

    const form = e.target;

    const contact = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value
    };

    try {
      const response = await fetch("http://localhost:3000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(contact)
      });

      if (response.ok) {
        alert("Message saved successfully!");
        form.reset();
      } else {
        alert("Error saving message");
      }

    } catch (error) {
      alert("Backend connection failed");
    }
  }

  return (
    <div>
      <h1>Contact Me</h1>

      <form onSubmit={sendMessage}>

        <input
          type="text"
          name="name"
          placeholder="Enter Your Name"
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Your Email"
          required
        />

        <br /><br />

        <input
          type="text"
          name="subject"
          placeholder="Enter Subject"
          required
        />

        <br /><br />

        <textarea
          name="message"
          placeholder="Enter Your Message"
          required
        ></textarea>

        <br /><br />

        <button type="submit">Send Message</button>

      </form>
    </div>
  );
}

export default Contact;
