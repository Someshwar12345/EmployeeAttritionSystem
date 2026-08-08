import csv
import random
from faker import Faker

fake = Faker()

departments = [
    "IT",
    "HR",
    "Finance",
    "Sales",
    "Marketing",
    "Operations"
]

data = []

for i in range(10000):

    age = random.randint(21, 60)

    salary = random.randint(25000, 150000)

    experience = random.randint(0, 35)

    department = random.choice(departments)

    attrition = random.choice([0,1])

    data.append({
        "EmployeeID": f"EMP{i+1}",
        "Name": fake.name(),
        "Age": age,
        "Salary": salary,
        "Department": department,
        "Experience": experience,
        "Attrition": attrition
    })

fieldnames = ["EmployeeID", "Name", "Age", "Salary", "Department", "Experience", "Attrition"]
with open("employee_data.csv", "w", newline="", encoding="utf-8") as csvfile:
    writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
    writer.writeheader()
    writer.writerows(data)

print("Dataset Created Successfully")
print("Total Records:", len(data))