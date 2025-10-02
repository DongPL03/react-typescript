import React, { useEffect } from "react";
import useTodos from "./hooks/useTodos";
const Heading = ({ title }: { title: string }) => {
  return <h2 className="font-primary font-bold text-2xl mb-5">{title}</h2>;
};
interface Data {
  id: string;
  text: string;
}
const App = () => {
  const { todos, onAddTodo, onRemoveTodo, inputRef } = useTodos([]);
  const [data, setData] = React.useState<Data | null>(null);
  useEffect(() => {
    fetch("data.json")
      .then((res) => res.json())
      .then((result) => {
        setData(result);
      });
  }, []);
  console.log("Data from JSON:", data);
  const onClickItem = (item: string) => {
    console.log("Clicked item:", item);
  };
  const products = [
    {
      id: 1,
      title: "Iphone 14",
      price: 1500,
      store: "tgdd",
    },
  ];
  return (
    <div>
      <Heading title="Todo App" />
      <List
        items={["Java", "JavaScript", "Python"]}
        onClickItem={(item: string) => onClickItem(item)}
      ></List>
      <Boxed>
        <div></div>
      </Boxed>
      <div className="max-w-sm ">
        <RenderList
          keyExtractor={(todo) => todo.id}
          items={todos}
          render={(todo) => (
            <div key={todo.id} className="flex items-center gap-x-3">
              <span>{todo.text}</span>
              <button
                onClick={() => onRemoveTodo(todo.id)}
                className="p-2 rounded-lg bg-red-500 text-white font-medium text-sm"
              >
                Remove
              </button>
            </div>
          )}
        ></RenderList>
        <RenderList
          items={products}
          keyExtractor={(product) => product.id}
          render={(product) => <div>{JSON.stringify(product)}</div>}
        ></RenderList>
        {/* <div className="mb-5 flex flex-col gap-y-5">
          {todos.map((todo) => (
            <div key={todo.id} className="flex items-center gap-x-3">
              <span>{todo.text}</span>
              <button
                onClick={() => onRemoveTodo(todo.id)}
                className="p-2 rounded-lg bg-red-500 text-white font-medium text-sm"
              >
                Remove
              </button>
            </div>
          ))}
        </div> */}
        <div className="flex items-center gap-x-5">
          <input
            ref={inputRef}
            type="text"
            className="p-4 border border-slate-200 rounded-lg outline-none"
          />
          <button
            onClick={onAddTodo}
            className="bg-blue-500 text-white text-center p-4 rounded"
          >
            Add Todo
          </button>
        </div>
      </div>
      <Button className="bg-blue-500 text-white p-5">Buy now</Button>
      <Input placeholder="Type here..." className="border border-slate-200" />
       <View as="h2" className="capitalize text-2xl font-medium my-5">
        This is a heading2
      </View>
    </div>
  );
};
const RenderList = <T,>({
  items,
  render,
  keyExtractor,
}: {
  items: T[];
  render: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string | number;
}) => {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={keyExtractor(item)}>{render(item)}</li>
      ))}
    </ul>
  );
};

const List = ({
  items,
  onClickItem = () => {},
}: {
  items: string[];
  onClickItem?: (item: string) => void;
}) => {
  return (
    <div>
      {items.map((item) => (
        <div key={item} onClick={() => onClickItem?.(item)}>
          {item}
        </div>
      ))}
    </div>
  );
};
const Boxed = ({ children }: { children: React.ReactNode }) => {
  return <div>{children}</div>;
};
type ButtonProps = {
  children: React.ReactNode;
} & React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;
const Button = ({ children, ...rest }: ButtonProps) => {
  return <button {...rest}>{children}</button>;
};
type InputProps = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
>;
const Input = (rest: InputProps) => {
  return <input {...rest} />;
};
type ViewProps<T extends keyof JSX.IntrinsicElements> = {
  children: React.ReactNode;
  as: T;
} & JSX.IntrinsicElements[T];
const View = <T extends keyof JSX.IntrinsicElements>({
  children,
  as,
  ...rest
}: ViewProps<T>) => {
  return React.createElement(as, { ...rest }, children);
};
export default App;
