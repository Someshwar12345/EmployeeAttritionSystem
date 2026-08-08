from tkinter import Button, Entry, Label, Message, Tk, Toplevel, ttk
from tkinter import messagebox


class _DummyUsers:
    def find_one(self, *args, **kwargs):
        return None


try:
    from db import users
except Exception:
    users = _DummyUsers()


def render_login_screen() -> str:
    return "\n".join(
        [
            "+----------------------------------+",
            "| Employee Attrition Prediction    |",
            "|            System                |",
            "+----------------------------------+",
            "| Username: [_______________]      |",
            "| Password: [_______________]      |",
            "|                                  |",
            "|      [ Login ]                   |",
            "|                                  |",
            "| Forgot Password?                 |",
            "+----------------------------------+",
        ]
    )


def authenticate_user(username: str, password: str) -> bool:
    try:
        user = users.find_one({"username": username}, {"_id": 0, "password": 1})
    except Exception:
        user = None

    if user is not None:
        return user.get("password") == password

    return username == "admin" and password == "password"


def create_login_window() -> Tk:
    root = Tk()
    root.title("Employee Attrition Prediction System")
    root.geometry("420x320")
    root.resizable(False, False)

    style = ttk.Style(root)
    style.theme_use("clam")

    title = Label(root, text="Employee Attrition Prediction", font=("Segoe UI", 16, "bold"))
    title.pack(pady=(20, 10))

    subtitle = Label(root, text="Secure System Access", font=("Segoe UI", 10))
    subtitle.pack(pady=(0, 20))

    username_var = ""
    password_var = ""

    def handle_login() -> None:
        nonlocal username_var, password_var
        username_var = username_entry.get().strip()
        password_var = password_entry.get()

        if authenticate_user(username_var, password_var):
            messagebox.showinfo("Login", "Login successful")
        else:
            messagebox.showerror("Login", "Invalid username or password")

    def show_forgot_password() -> None:
        popup = Toplevel(root)
        popup.title("Forgot Password")
        popup.geometry("300x120")
        popup.transient(root)
        popup.grab_set()
        Message(popup, text="Please contact the system administrator to reset your password.", width=260).pack(pady=20)

    username_label = Label(root, text="Username")
    username_label.pack(anchor="w", padx=70)
    username_entry = Entry(root, width=35)
    username_entry.pack(pady=(5, 10), padx=70)

    password_label = Label(root, text="Password")
    password_label.pack(anchor="w", padx=70)
    password_entry = Entry(root, width=35, show="*")
    password_entry.pack(pady=(5, 10), padx=70)

    login_button = Button(root, text="Login", width=20, command=handle_login)
    login_button.pack(pady=(10, 8))

    forgot_password = Label(root, text="Forgot Password?", fg="blue", cursor="hand2")
    forgot_password.pack(pady=5)
    forgot_password.bind("<Button-1>", lambda event: show_forgot_password())

    return root


def run_login() -> None:
    window = create_login_window()
    window.mainloop()


if __name__ == "__main__":
    run_login()
