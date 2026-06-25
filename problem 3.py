import os

# specify the directory path (change this to your folder)
path = "/"

# get the list of contents
contents = os.listdir(path)

# print each item
print("Contents of directory:")
for item in contents:
    print(item)