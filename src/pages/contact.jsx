export default function Contact() {
    return (
      <section className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-gray-900">Get in Touch</h2>
        <p className="mt-4 text-gray-600 max-w-2xl text-center">
          Feel free to reach out via email at 
          <a href="mailto:your@email.com" className="text-indigo-600 underline ml-1">
            paigeinoue@gmail.com
          </a>. 
          Or connect with me on 
          <a 
            href="https://www.linkedin.com/in/paige-inoue-558489310/" 
            target="_blank" 
            rel="noopener noreferrer" className="text-indigo-600 underline ml-1">
            LinkedIn
          </a>.
        </p>
      </section>
    );
  }
  