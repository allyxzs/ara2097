.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara2097 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara2097 demo

grafico:
	./bin/ara2097 grafico > assets/grafico.svg

serve:
	./bin/ara2097 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara2097 grafico > /tmp/ara2097-grafico-check.svg
	diff assets/grafico.svg /tmp/ara2097-grafico-check.svg
	./bin/ara2097 demo > /dev/null
	./bin/ara2097 assess exemplo/cenarios.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
