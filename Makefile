REMOTE_PATH=/home/ander2/Work/estropadak-nginx/dist

build: src/app/*
	ng build -c production --source-map=false

clean: dist/*
	rm -rf dist/*

deploy: dist/*
	scp -r ./dist/browser/* ander2@estropadak.eus:$(REMOTE_PATH)

all: clean build deploy
