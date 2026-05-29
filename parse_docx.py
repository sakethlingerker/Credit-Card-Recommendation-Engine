import docx

doc = docx.Document("Assignment.docx")
fullText = []
for para in doc.paragraphs:
    fullText.append(para.text)

for table in doc.tables:
    for row in table.rows:
        row_text = [cell.text.strip() for cell in row.cells]
        fullText.append(" | ".join(row_text))

with open("Assignment_text.txt", "w", encoding="utf-8") as f:
    f.write("\n".join(fullText))

print("Parsing complete! Written to Assignment_text.txt")
