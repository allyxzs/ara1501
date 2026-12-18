.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1501 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1501 demo
grafico:
	./bin/ara1501 grafico > assets/grafico.svg
serve:
	./bin/ara1501 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1501 grafico > /tmp/ara1501-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1501-grafico-check.svg
	./bin/ara1501 demo > /dev/null
	./bin/ara1501 check exemplo/clausulas.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
