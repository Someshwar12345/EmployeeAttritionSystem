try:
    from pymongo import MongoClient
except Exception:  # pragma: no cover - handled gracefully when dependency is unavailable
    MongoClient = None


class _DummyCollection:
    def find_one(self, *args, **kwargs):
        return None

    def count_documents(self, *args, **kwargs):
        return 0


if MongoClient is None:
    client = None
    db = None
    users = _DummyCollection()
    employees = _DummyCollection()
    predictions = _DummyCollection()
    reports = _DummyCollection()
else:
    client = MongoClient("mongodb://localhost:27017/")

    db = client["employee_attrition_db"]

    users = db["users"]
    employees = db["employees"]
    predictions = db["predictions"]
    reports = db["reports"]