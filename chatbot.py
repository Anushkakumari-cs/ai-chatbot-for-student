def get_response(user_message):

    user_message = user_message.lower()

    if "hello" in user_message or "hi" in user_message:
        return "Hello! How can I help you with your studies?"

    elif "python" in user_message:
        return "Python is a high-level programming language that is easy to learn and widely used in web development, AI, data science, and automation."

    elif "java" in user_message:
        return "Java is an object-oriented programming language used for web applications, enterprise software, Android development, and many other applications."

    elif "html" in user_message:
        return "HTML stands for HyperText Markup Language. It is used to create the structure of web pages."

    elif "css" in user_message:
        return "CSS stands for Cascading Style Sheets. It is used to design and style HTML web pages."

    elif "sql" in user_message:
        return "SQL stands for Structured Query Language. It is used to store, retrieve, update, and manage data in databases."

    elif "bye" in user_message:
        return "Goodbye! Keep learning and have a great day!"

    else:
        return "Sorry, I don't know the answer to that question yet."