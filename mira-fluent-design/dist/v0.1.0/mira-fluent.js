var mc = Object.defineProperty;
var jn = (o) => {
  throw TypeError(o);
};
var bc = (o, t, e) => t in o ? mc(o, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : o[t] = e;
var Xe = (o, t, e) => bc(o, typeof t != "symbol" ? t + "" : t, e), fs = (o, t, e) => t.has(o) || jn("Cannot " + e);
var $ = (o, t, e) => (fs(o, t, "read from private field"), e ? e.call(o) : t.get(o)), It = (o, t, e) => t.has(o) ? jn("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(o) : t.set(o, e), lt = (o, t, e, i) => (fs(o, t, "write to private field"), i ? i.call(o, e) : t.set(o, e), e), pt = (o, t, e) => (fs(o, t, "access private method"), e);
const b = Object.freeze({
  prefix: "fluent",
  shadowRootMode: "open",
  registry: globalThis.customElements
});
function vc(o) {
  return (t) => t?.nodeType !== Node.ELEMENT_NODE ? !1 : t.tagName.toLowerCase().endsWith(o);
}
function Wn(...o) {
  return o.every((t) => t instanceof HTMLElement);
}
function gs(o, t = "-accordion-item") {
  return vc(t)(o);
}
const xc = `${b.prefix}-accordion-item`;
class sn {
  /**
   * Creates a binding.
   * @param evaluate - Evaluates the binding.
   * @param policy - The security policy to associate with this binding.
   * @param isVolatile - Indicates whether the binding is volatile.
   */
  constructor(t, e, i = !1) {
    this.evaluate = t, this.policy = e, this.isVolatile = i;
  }
}
var Tt;
(function(o) {
  o[o.needsArrayObservation = 1101] = "needsArrayObservation", o[o.onlySetDOMPolicyOnce = 1201] = "onlySetDOMPolicyOnce", o[o.bindingInnerHTMLRequiresTrustedTypes = 1202] = "bindingInnerHTMLRequiresTrustedTypes", o[o.twoWayBindingRequiresObservables = 1203] = "twoWayBindingRequiresObservables", o[o.hostBindingWithoutHost = 1204] = "hostBindingWithoutHost", o[o.unsupportedBindingBehavior = 1205] = "unsupportedBindingBehavior", o[o.directCallToHTMLTagNotAllowed = 1206] = "directCallToHTMLTagNotAllowed", o[o.onlySetTemplatePolicyOnce = 1207] = "onlySetTemplatePolicyOnce", o[o.cannotSetTemplatePolicyAfterCompilation = 1208] = "cannotSetTemplatePolicyAfterCompilation", o[o.blockedByDOMPolicy = 1209] = "blockedByDOMPolicy", o[o.invalidHydrationAttributeMarker = 1210] = "invalidHydrationAttributeMarker", o[o.duplicateRenderInstruction = 1211] = "duplicateRenderInstruction", o[o.missingElementDefinition = 1401] = "missingElementDefinition", o[o.noRegistrationForContext = 1501] = "noRegistrationForContext", o[o.noFactoryForResolver = 1502] = "noFactoryForResolver", o[o.invalidResolverStrategy = 1503] = "invalidResolverStrategy", o[o.cannotAutoregisterDependency = 1504] = "cannotAutoregisterDependency", o[o.cannotResolveKey = 1505] = "cannotResolveKey", o[o.cannotConstructNativeFunction = 1506] = "cannotConstructNativeFunction", o[o.cannotJITRegisterNonConstructor = 1507] = "cannotJITRegisterNonConstructor", o[o.cannotJITRegisterIntrinsic = 1508] = "cannotJITRegisterIntrinsic", o[o.cannotJITRegisterInterface = 1509] = "cannotJITRegisterInterface", o[o.invalidResolver = 1510] = "invalidResolver", o[o.invalidKey = 1511] = "invalidKey", o[o.noDefaultResolver = 1512] = "noDefaultResolver", o[o.cyclicDependency = 1513] = "cyclicDependency", o[o.connectUpdateRequiresController = 1514] = "connectUpdateRequiresController";
})(Tt || (Tt = {}));
const Oi = (o) => typeof o == "function", Je = (o) => typeof o == "string", yc = () => {
}, $c = /* @__PURE__ */ Object.create(null), te = {
  /**
   * Sends a warning to the developer.
   * @param code - The warning code to send.
   * @param values - Values relevant for the warning message.
   */
  warn(o, t) {
  },
  /**
   * Creates an error from a code.
   * @param code - The error code.
   * @param values - Values relevant for the error message.
   */
  error(o, t) {
    return new Error(`Error ${o}`);
  },
  /**
   * Adds debug messages for errors and warnings.
   * @param messages - The message dictionary to add.
   */
  addMessages(o) {
    Object.assign($c, o);
  }
}, kc = Object.freeze([]);
function nn() {
  const o = /* @__PURE__ */ new Map();
  return Object.freeze({
    register(t) {
      return o.has(t.type) ? !1 : (o.set(t.type, t), !0);
    },
    getByType(t) {
      return o.get(t);
    },
    getForInstance(t) {
      if (t != null)
        return o.get(t.constructor);
    }
  });
}
function Ra() {
  const o = /* @__PURE__ */ new WeakMap();
  return function(t) {
    let e = o.get(t);
    if (e === void 0) {
      let i = Reflect.getPrototypeOf(t);
      for (; e === void 0 && i !== null; )
        e = o.get(i), i = Reflect.getPrototypeOf(i);
      e = e === void 0 ? [] : e.slice(0), o.set(t, e);
    }
    return e;
  };
}
function Co(o) {
  o.prototype.toJSON = yc;
}
class Da extends sn {
  createObserver() {
    return this;
  }
  bind(t) {
    return this.evaluate(t.source, t.context);
  }
}
Co(Da);
function Va(o, t) {
  return new Da(o, t);
}
class Hs {
  /**
   * Creates an instance of SubscriberSet for the specified subject.
   * @param subject - The subject that subscribers will receive notifications from.
   * @param initialSubscriber - An initial subscriber to changes.
   */
  constructor(t, e) {
    this.sub1 = void 0, this.sub2 = void 0, this.spillover = void 0, this.subject = t, this.sub1 = e;
  }
  /**
   * Checks whether the provided subscriber has been added to this set.
   * @param subscriber - The subscriber to test for inclusion in this set.
   */
  has(t) {
    return this.spillover === void 0 ? this.sub1 === t || this.sub2 === t : this.spillover.indexOf(t) !== -1;
  }
  /**
   * Subscribes to notification of changes in an object's state.
   * @param subscriber - The object that is subscribing for change notification.
   */
  subscribe(t) {
    const e = this.spillover;
    if (e === void 0) {
      if (this.has(t))
        return;
      if (this.sub1 === void 0) {
        this.sub1 = t;
        return;
      }
      if (this.sub2 === void 0) {
        this.sub2 = t;
        return;
      }
      this.spillover = [this.sub1, this.sub2, t], this.sub1 = void 0, this.sub2 = void 0;
    } else
      e.indexOf(t) === -1 && e.push(t);
  }
  /**
   * Unsubscribes from notification of changes in an object's state.
   * @param subscriber - The object that is unsubscribing from change notification.
   */
  unsubscribe(t) {
    const e = this.spillover;
    if (e === void 0)
      this.sub1 === t ? this.sub1 = void 0 : this.sub2 === t && (this.sub2 = void 0);
    else {
      const i = e.indexOf(t);
      i !== -1 && e.splice(i, 1);
    }
  }
  /**
   * Notifies all subscribers.
   * @param args - Data passed along to subscribers during notification.
   */
  notify(t) {
    const e = this.spillover, i = this.subject;
    if (e === void 0) {
      const r = this.sub1, s = this.sub2;
      r !== void 0 && r.handleChange(i, t), s !== void 0 && s.handleChange(i, t);
    } else
      for (let r = 0, s = e.length; r < s; ++r)
        e[r].handleChange(i, t);
  }
}
class ja {
  /**
   * Creates an instance of PropertyChangeNotifier for the specified subject.
   * @param subject - The object that subscribers will receive notifications for.
   */
  constructor(t) {
    this.subscribers = {}, this.subjectSubscribers = null, this.subject = t;
  }
  /**
   * Notifies all subscribers, based on the specified property.
   * @param propertyName - The property name, passed along to subscribers during notification.
   */
  notify(t) {
    var e, i;
    (e = this.subscribers[t]) === null || e === void 0 || e.notify(t), (i = this.subjectSubscribers) === null || i === void 0 || i.notify(t);
  }
  /**
   * Subscribes to notification of changes in an object's state.
   * @param subscriber - The object that is subscribing for change notification.
   * @param propertyToWatch - The name of the property that the subscriber is interested in watching for changes.
   */
  subscribe(t, e) {
    var i, r;
    let s;
    e ? s = (i = this.subscribers[e]) !== null && i !== void 0 ? i : this.subscribers[e] = new Hs(this.subject) : s = (r = this.subjectSubscribers) !== null && r !== void 0 ? r : this.subjectSubscribers = new Hs(this.subject), s.subscribe(t);
  }
  /**
   * Unsubscribes from notification of changes in an object's state.
   * @param subscriber - The object that is unsubscribing from change notification.
   * @param propertyToUnwatch - The name of the property that the subscriber is no longer interested in watching.
   */
  unsubscribe(t, e) {
    var i, r;
    e ? (i = this.subscribers[e]) === null || i === void 0 || i.unsubscribe(t) : (r = this.subjectSubscribers) === null || r === void 0 || r.unsubscribe(t);
  }
}
const Se = [], Os = [], wc = globalThis.requestAnimationFrame;
let an = !0;
function Sc() {
  if (Os.length)
    throw Os.shift();
}
function _c(o) {
  try {
    o.call();
  } catch (t) {
    if (an)
      Os.push(t), setTimeout(Sc, 0);
    else
      throw Se.length = 0, t;
  }
}
function Rs() {
  let t = 0;
  for (; t < Se.length; )
    if (_c(Se[t]), t++, t > 1024) {
      for (let e = 0, i = Se.length - t; e < i; e++)
        Se[e] = Se[e + t];
      Se.length -= t, t = 0;
    }
  Se.length = 0;
}
function qn(o) {
  Se.push(o), Se.length < 2 && (an ? wc(Rs) : Rs());
}
const Z = Object.freeze({
  enqueue: qn,
  next: () => new Promise(qn),
  process: Rs,
  setMode: (o) => an = o
}), Fr = Object.freeze({
  /**
   * The source to controller lifetime relationship is unknown.
   */
  unknown: void 0,
  /**
   * The source and controller lifetimes are coupled to one another.
   * They can/will be GC'd together.
   */
  coupled: 1
}), z = (() => {
  const o = Z.enqueue, t = /(:|&&|\|\||if|\?\.)/, e = /* @__PURE__ */ new WeakMap();
  let i, r = (c) => {
    throw te.error(Tt.needsArrayObservation);
  };
  function s(c) {
    var l;
    let h = (l = c.$fastController) !== null && l !== void 0 ? l : e.get(c);
    return h === void 0 && (Array.isArray(c) ? h = r(c) : e.set(c, h = new ja(c))), h;
  }
  const n = Ra();
  class a {
    constructor(l) {
      this.name = l, this.field = `_${l}`, this.callback = `${l}Changed`;
    }
    getValue(l) {
      return i !== void 0 && i.watch(l, this.name), l[this.field];
    }
    setValue(l, h) {
      const y = this.field, g = l[y];
      if (g !== h) {
        l[y] = h;
        const w = l[this.callback];
        Oi(w) && w.call(l, g, h), s(l).notify(this.name);
      }
    }
  }
  class d extends Hs {
    constructor(l, h, y = !1) {
      super(l, h), this.expression = l, this.isVolatileBinding = y, this.needsRefresh = !0, this.needsQueue = !0, this.isAsync = !0, this.first = this, this.last = null, this.propertySource = void 0, this.propertyName = void 0, this.notifier = void 0, this.next = void 0;
    }
    setMode(l) {
      this.isAsync = this.needsQueue = l;
    }
    bind(l) {
      const h = this.observe(l.source, l.context);
      return !l.isBound && this.requiresUnbind(l) && l.onUnbind(this), h;
    }
    requiresUnbind(l) {
      return l.sourceLifetime !== Fr.coupled || this.first !== this.last || this.first.propertySource !== l.source;
    }
    unbind(l) {
      this.dispose();
    }
    observe(l, h) {
      this.needsRefresh && this.last !== null && this.dispose();
      const y = i;
      i = this.needsRefresh ? this : void 0, this.needsRefresh = this.isVolatileBinding;
      let g;
      try {
        g = this.expression(l, h);
      } finally {
        i = y;
      }
      return g;
    }
    // backwards compat with v1 kernel
    disconnect() {
      this.dispose();
    }
    dispose() {
      if (this.last !== null) {
        let l = this.first;
        for (; l !== void 0; )
          l.notifier.unsubscribe(this, l.propertyName), l = l.next;
        this.last = null, this.needsRefresh = this.needsQueue = this.isAsync;
      }
    }
    watch(l, h) {
      const y = this.last, g = s(l), w = y === null ? this.first : {};
      if (w.propertySource = l, w.propertyName = h, w.notifier = g, g.subscribe(this, h), y !== null) {
        if (!this.needsRefresh) {
          let N;
          i = void 0, N = y.propertySource[y.propertyName], i = this, l === N && (this.needsRefresh = !0);
        }
        y.next = w;
      }
      this.last = w;
    }
    handleChange() {
      this.needsQueue ? (this.needsQueue = !1, o(this)) : this.isAsync || this.call();
    }
    call() {
      this.last !== null && (this.needsQueue = this.isAsync, this.notify(this));
    }
    *records() {
      let l = this.first;
      for (; l !== void 0; )
        yield l, l = l.next;
    }
  }
  return Co(d), Object.freeze({
    /**
     * @internal
     * @param factory - The factory used to create array observers.
     */
    setArrayObserverFactory(c) {
      r = c;
    },
    /**
     * Gets a notifier for an object or Array.
     * @param source - The object or Array to get the notifier for.
     */
    getNotifier: s,
    /**
     * Records a property change for a source object.
     * @param source - The object to record the change against.
     * @param propertyName - The property to track as changed.
     */
    track(c, l) {
      i && i.watch(c, l);
    },
    /**
     * Notifies watchers that the currently executing property getter or function is volatile
     * with respect to its observable dependencies.
     */
    trackVolatile() {
      i && (i.needsRefresh = !0);
    },
    /**
     * Notifies subscribers of a source object of changes.
     * @param source - the object to notify of changes.
     * @param args - The change args to pass to subscribers.
     */
    notify(c, l) {
      s(c).notify(l);
    },
    /**
     * Defines an observable property on an object or prototype.
     * @param target - The target object to define the observable on.
     * @param nameOrAccessor - The name of the property to define as observable;
     * or a custom accessor that specifies the property name and accessor implementation.
     */
    defineProperty(c, l) {
      Je(l) && (l = new a(l)), n(c).push(l), Reflect.defineProperty(c, l.name, {
        enumerable: !0,
        get() {
          return l.getValue(this);
        },
        set(h) {
          l.setValue(this, h);
        }
      });
    },
    /**
     * Finds all the observable accessors defined on the target,
     * including its prototype chain.
     * @param target - The target object to search for accessor on.
     */
    getAccessors: n,
    /**
     * Creates a {@link ExpressionNotifier} that can watch the
     * provided {@link Expression} for changes.
     * @param expression - The binding to observe.
     * @param initialSubscriber - An initial subscriber to changes in the binding value.
     * @param isVolatileBinding - Indicates whether the binding's dependency list must be re-evaluated on every value evaluation.
     */
    binding(c, l, h = this.isVolatileBinding(c)) {
      return new d(c, l, h);
    },
    /**
     * Determines whether a binding expression is volatile and needs to have its dependency list re-evaluated
     * on every evaluation of the value.
     * @param expression - The binding to inspect.
     */
    isVolatileBinding(c) {
      return t.test(c.toString());
    }
  });
})();
function A(o, t) {
  z.defineProperty(o, t);
}
const Xn = /* @__PURE__ */ (() => {
  let o = null;
  return {
    get() {
      return o;
    },
    set(t) {
      o = t;
    }
  };
})(), Ci = Object.freeze({
  /**
   * A default execution context.
   */
  default: {
    index: 0,
    length: 0,
    get event() {
      return Ci.getEvent();
    },
    eventDetail() {
      return this.event.detail;
    },
    eventTarget() {
      return this.event.target;
    }
  },
  /**
   * Gets the current event.
   * @returns An event object.
   */
  getEvent() {
    return Xn.get();
  },
  /**
   * Sets the current event.
   * @param event - An event object.
   */
  setEvent(o) {
    Xn.set(o);
  }
});
class Ac extends sn {
  createObserver(t) {
    return z.binding(this.evaluate, t, this.isVolatile);
  }
}
function Wa(o, t, e = z.isVolatileBinding(o)) {
  return new Ac(o, t, e);
}
const wt = Object.freeze({
  /**
   * Not aspected.
   */
  none: 0,
  /**
   * An attribute.
   */
  attribute: 1,
  /**
   * A boolean attribute.
   */
  booleanAttribute: 2,
  /**
   * A property.
   */
  property: 3,
  /**
   * Content
   */
  content: 4,
  /**
   * A token list.
   */
  tokenList: 5,
  /**
   * An event.
   */
  event: 6
}), Un = (o) => o, Cc = globalThis.trustedTypes ? globalThis.trustedTypes.createPolicy("fast-element", { createHTML: Un }) : { createHTML: Un };
let lr = Object.freeze({
  createHTML(o) {
    return Cc.createHTML(o);
  },
  protect(o, t, e, i) {
    return i;
  }
});
const zc = lr, Ro = Object.freeze({
  /**
   * Gets the dom policy used by the templating system.
   */
  get policy() {
    return lr;
  },
  /**
   * Sets the dom policy used by the templating system.
   * @param policy - The policy to set.
   * @remarks
   * This API can only be called once, for security reasons. It should be
   * called by the application developer at the start of their program.
   */
  setPolicy(o) {
    if (lr !== zc)
      throw te.error(Tt.onlySetDOMPolicyOnce);
    lr = o;
  },
  /**
   * Sets an attribute value on an element.
   * @param element - The element to set the attribute value on.
   * @param attributeName - The attribute name to set.
   * @param value - The value of the attribute to set.
   * @remarks
   * If the value is `null` or `undefined`, the attribute is removed, otherwise
   * it is set to the provided value using the standard `setAttribute` API.
   */
  setAttribute(o, t, e) {
    e == null ? o.removeAttribute(t) : o.setAttribute(t, e);
  },
  /**
   * Sets a boolean attribute value.
   * @param element - The element to set the boolean attribute value on.
   * @param attributeName - The attribute name to set.
   * @param value - The value of the attribute to set.
   * @remarks
   * If the value is true, the attribute is added; otherwise it is removed.
   */
  setBooleanAttribute(o, t, e) {
    e ? o.setAttribute(t, "") : o.removeAttribute(t);
  }
}), ms = "boolean", Gn = "reflect", vr = Object.freeze({
  /**
   * Locates all attribute configurations associated with a type.
   */
  locate: Ra()
}), Bc = {
  toView(o) {
    return o ? "" : null;
  },
  fromView(o) {
    return !!o;
  }
};
function Yn(o) {
  if (o == null)
    return null;
  const t = o * 1;
  return isNaN(t) ? null : t;
}
const Nt = {
  toView(o) {
    const t = Yn(o);
    return t && t.toString();
  },
  fromView: Yn
};
class xr {
  /**
   * Creates an instance of AttributeDefinition.
   * @param Owner - The class constructor that owns this attribute.
   * @param name - The name of the property associated with the attribute.
   * @param attribute - The name of the attribute in HTML.
   * @param mode - The {@link AttributeMode} that describes the behavior of this attribute.
   * @param converter - A {@link ValueConverter} that integrates with the property getter/setter
   * to convert values to and from a DOM string.
   */
  constructor(t, e, i = e.toLowerCase(), r = Gn, s) {
    this.guards = /* @__PURE__ */ new Set(), this.Owner = t, this.name = e, this.attribute = i, this.mode = r, this.converter = s, this.fieldName = `_${e}`, this.callbackName = `${e}Changed`, this.hasCallback = this.callbackName in t.prototype, r === ms && s === void 0 && (this.converter = Bc);
  }
  /**
   * Sets the value of the attribute/property on the source element.
   * @param source - The source element to access.
   * @param newValue - The value to set the attribute/property to.
   */
  setValue(t, e) {
    const i = t[this.fieldName], r = this.converter;
    r !== void 0 && (e = r.fromView(e)), i !== e && (t[this.fieldName] = e, this.tryReflectToAttribute(t), this.hasCallback && t[this.callbackName](i, e), t.$fastController.notify(this.name));
  }
  /**
   * Gets the value of the attribute/property on the source element.
   * @param source - The source element to access.
   */
  getValue(t) {
    return z.track(t, this.name), t[this.fieldName];
  }
  /** @internal */
  onAttributeChangedCallback(t, e) {
    this.guards.has(t) || (this.guards.add(t), this.mode === ms ? this.setValue(t, e !== null) : this.setValue(t, e), this.guards.delete(t));
  }
  tryReflectToAttribute(t) {
    const e = this.mode, i = this.guards;
    i.has(t) || e === "fromView" || Z.enqueue(() => {
      i.add(t);
      const r = t[this.fieldName];
      switch (e) {
        case Gn: {
          const s = this.converter;
          Ro.setAttribute(t, this.attribute, s !== void 0 ? s.toView(r) : r);
          break;
        }
        case ms:
          Ro.setBooleanAttribute(t, this.attribute, r);
          break;
      }
      i.delete(t);
    });
  }
  /**
   * Collects all attribute definitions associated with the owner.
   * @param Owner - The class constructor to collect attribute for.
   * @param attributeLists - Any existing attributes to collect and merge with those associated with the owner.
   * @internal
   */
  static collect(t, ...e) {
    const i = [];
    e.push(vr.locate(t));
    for (let r = 0, s = e.length; r < s; ++r) {
      const n = e[r];
      if (n !== void 0)
        for (let a = 0, d = n.length; a < d; ++a) {
          const c = n[a];
          Je(c) ? i.push(new xr(t, c)) : i.push(new xr(t, c.property, c.attribute, c.mode, c.converter));
        }
    }
    return i;
  }
}
function p(o, t) {
  let e;
  function i(r, s) {
    arguments.length > 1 && (e.property = s), vr.locate(r.constructor).push(e);
  }
  if (arguments.length > 1) {
    e = {}, i(o, t);
    return;
  }
  return e = o === void 0 ? {} : o, i;
}
let bs;
function qa(o) {
  return o.reduce((t, e) => (e instanceof Lt ? t.push(...qa(e.styles)) : t.push(e), t), []);
}
class Lt {
  /**
   * Gets the StyleStrategy associated with these element styles.
   */
  get strategy() {
    return this._strategy === null && (bs || Lt.setDefaultStrategy(Lt.supportsAdoptedStyleSheets ? Ec() : Mc()), this.withStrategy(bs)), this._strategy;
  }
  /**
   * Creates an instance of ElementStyles.
   * @param styles - The styles that will be associated with elements.
   */
  constructor(t) {
    this.styles = t, this.targets = /* @__PURE__ */ new WeakSet(), this._strategy = null;
  }
  /** @internal */
  addStylesTo(t) {
    this.strategy.addStylesTo(t), this.targets.add(t);
  }
  /** @internal */
  removeStylesFrom(t) {
    this.strategy.removeStylesFrom(t), this.targets.delete(t);
  }
  /** @internal */
  isAttachedTo(t) {
    return this.targets.has(t);
  }
  /**
   * Sets the strategy that handles adding/removing these styles for an element.
   * @param strategy - The strategy to use.
   */
  withStrategy(t) {
    return this._strategy = new t(qa(this.styles)), this;
  }
  /**
   * Sets the default strategy type to use when creating style strategies.
   * @param Strategy - The strategy type to construct.
   */
  static setDefaultStrategy(t) {
    bs = t;
  }
  /**
   * Normalizes a set of composable style options.
   * @param styles - The style options to normalize.
   * @returns A singular ElementStyles instance or undefined.
   */
  static normalize(t) {
    return t === void 0 ? void 0 : Array.isArray(t) ? new Lt(t) : t instanceof Lt ? t : new Lt([t]);
  }
}
Lt.supportsAdoptedStyleSheets = Array.isArray(document.adoptedStyleSheets) && "replace" in CSSStyleSheet.prototype;
function Ec() {
  const o = /* @__PURE__ */ new Map();
  return class {
    constructor(e) {
      this.sheets = e.map((i) => {
        if (i instanceof CSSStyleSheet)
          return i;
        let r = o.get(i);
        return r === void 0 && (r = new CSSStyleSheet(), r.replaceSync(i), o.set(i, r)), r;
      });
    }
    addStylesTo(e) {
      const i = e;
      i.adoptedStyleSheets = [...i.adoptedStyleSheets, ...this.sheets];
    }
    removeStylesFrom(e) {
      const i = e;
      i.adoptedStyleSheets = i.adoptedStyleSheets.filter((r) => this.sheets.indexOf(r) === -1);
    }
  };
}
let Nc = 0;
function Mc() {
  return class {
    constructor(t) {
      this.styles = t, this.styleClass = `fast-${++Nc}`;
    }
    addStylesTo(t) {
      const e = t === document ? document.body : t;
      for (let i = 0; i < this.styles.length; i++) {
        const r = document.createElement("style");
        r.innerHTML = this.styles[i], r.className = this.styleClass, e.append(r);
      }
    }
    removeStylesFrom(t) {
      const e = t === document ? document.body : t, i = e.querySelectorAll(`.${this.styleClass}`);
      for (let r = 0, s = i.length; r < s; ++r)
        e.removeChild(i[r]);
    }
  };
}
const Ic = {}, Kn = /* @__PURE__ */ new WeakMap(), vs = nn(), zi = Object.freeze({
  register(o) {
    if (!vs.register(o))
      return !1;
    const t = Xa(o.registry);
    return Object.prototype.hasOwnProperty.call(t, o.name) || z.defineProperty(t, o.name), t[o.name] = o.type, !0;
  },
  getByType: vs.getByType,
  getForInstance: vs.getForInstance,
  whenRegistered: Pc
});
function Xa(o = customElements) {
  if (o === customElements)
    return Ic;
  let t = Kn.get(o);
  return t || (t = {}, Kn.set(o, t)), t;
}
function Zn(o) {
  return o === void 0 ? void 0 : zi.getByType(o);
}
function Pc(o, t = customElements) {
  const e = Xa(t);
  Object.prototype.hasOwnProperty.call(e, o) || z.defineProperty(e, o);
  const i = Zn(e[o]);
  return i !== void 0 ? Promise.resolve(i) : new Promise((r) => {
    const s = z.getNotifier(e), n = {
      handleChange: () => {
        const a = Zn(e[o]);
        a !== void 0 && (s.unsubscribe(n, o), r(a));
      }
    };
    s.subscribe(n, o);
  });
}
const Jn = { mode: "open" }, Qn = {}, ta = /* @__PURE__ */ new Set(), yr = /* @__PURE__ */ new WeakMap(), dr = /* @__PURE__ */ new WeakMap(), go = /* @__PURE__ */ new WeakMap(), ea = /* @__PURE__ */ new WeakMap(), Tc = /* @__PURE__ */ new WeakMap();
function Lc(o) {
  return Oi(o);
}
function Fc(o) {
  return typeof o?.then == "function";
}
function oa(o, t) {
  if (dr.delete(o), o.template === void 0 && t !== void 0 && (o.template = t), o.template !== void 0)
    return go.delete(o), yr.delete(o), o.template;
}
function Ua(o, t = o.registry, e) {
  if (!e?.length)
    return;
  const i = o;
  let r = ea.get(i);
  if (!r?.has(t)) {
    r === void 0 && (r = /* @__PURE__ */ new WeakSet(), ea.set(i, r)), r.add(t);
    for (const s of e)
      s(o);
  }
}
function xs(o) {
  var t;
  return (t = Tc.get(o)) !== null && t !== void 0 ? t : null;
}
function Ga(o) {
  if (o.template !== void 0)
    return go.delete(o), o.template;
  const t = dr.get(o);
  if (t)
    return t;
  const e = yr.get(o);
  if (!e)
    return;
  go.delete(o);
  let i;
  try {
    i = e(o);
  } catch (r) {
    throw go.set(o, r), r;
  }
  if (Fc(i)) {
    const r = Promise.resolve(i).then((s) => oa(o, s)).catch((s) => {
      throw dr.delete(o), go.set(o, s), s;
    });
    return dr.set(o, r), r;
  }
  return oa(o, i);
}
function Hc(o, t) {
  const e = o;
  if (t === void 0) {
    go.delete(e);
    return;
  }
  go.set(e, t);
}
class Be {
  /**
   * Indicates if this element has been defined in at least one registry.
   */
  get isDefined() {
    return this.platformDefined;
  }
  constructor(t, e = t.definition) {
    var i;
    this.platformDefined = !1, Je(e) && (e = { name: e }), this.type = t, this.name = e.name, this.registry = (i = e.registry) !== null && i !== void 0 ? i : customElements, Lc(e.template) ? yr.set(this, e.template) : this.template = e.template;
    const r = t.prototype, s = xr.collect(t, e.attributes), n = new Array(s.length), a = {}, d = {};
    for (let c = 0, l = s.length; c < l; ++c) {
      const h = s[c];
      n[c] = h.attribute, a[h.name] = h, d[h.attribute] = h, z.defineProperty(r, h);
    }
    Reflect.defineProperty(t, "observedAttributes", {
      value: n,
      enumerable: !0
    }), this.attributes = s, this.propertyLookup = a, this.attributeLookup = d, this.shadowOptions = e.shadowOptions === void 0 ? Jn : e.shadowOptions === null ? void 0 : Object.assign(Object.assign({}, Jn), e.shadowOptions), this.elementOptions = e.elementOptions === void 0 ? Qn : Object.assign(Object.assign({}, Qn), e.elementOptions), this.styles = Lt.normalize(e.styles), this.schema = e.schema, zi.register(this);
  }
  /**
   * Defines a custom element based on this definition.
   * @param registry - The element registry to define the element in.
   * @param extensions - An optional array of extension callbacks to invoke
   * with this definition before platform registration.
   * @remarks
   * This operation is idempotent per registry.
   */
  define(t = this.registry, e) {
    const i = this.type;
    if (!t.get(this.name)) {
      if (Ua(this, t, e), this.template === void 0 && yr.has(this))
        return Promise.resolve().then(() => Ga(this)).then((r) => {
          r !== void 0 && !t.get(this.name) && (this.platformDefined = !0, t.define(this.name, i, this.elementOptions));
        }).catch((r) => {
          Hc(this, r), z.notify(this, "template");
        }), this;
      this.platformDefined = !0, t.define(this.name, i, this.elementOptions);
    }
    return this;
  }
  /**
   * Creates an instance of FASTElementDefinition.
   * @param type - The type this definition is being created for.
   * @param nameOrDef - The name of the element to define or a config object
   * that describes the element to define.
   */
  static compose(t, e) {
    const i = ta.has(t) || zi.getByType(t) ? new Be(class extends t {
    }, e) : new Be(t, e);
    return Promise.resolve(i);
  }
  /**
   * Registers a FASTElement base type.
   * @param type - The type to register as a base type.
   * @internal
   */
  static registerBaseType(t) {
    ta.add(t);
  }
}
Be.getByType = zi.getByType;
Be.getForInstance = zi.getForInstance;
z.defineProperty(Be.prototype, "template");
const Oc = {
  bubbles: !0,
  composed: !0,
  cancelable: !0
}, ys = "isConnected", Ya = /* @__PURE__ */ new WeakMap(), $s = Symbol("fast-late-attribute-observer");
function cr(o) {
  var t, e;
  return (e = (t = o.shadowRoot) !== null && t !== void 0 ? t : Ya.get(o)) !== null && e !== void 0 ? e : null;
}
let ia;
var jt;
(function(o) {
  o[o.connecting = 0] = "connecting", o[o.connected = 1] = "connected", o[o.disconnecting = 2] = "disconnecting", o[o.disconnected = 3] = "disconnected";
})(jt || (jt = {}));
class fe {
  /**
   * Indicates whether or not the custom element has been
   * connected to the document.
   */
  get isConnected() {
    return z.track(this, ys), this.stage === jt.connected;
  }
  /**
   * The context the expression is evaluated against.
   */
  get context() {
    var t, e;
    return (e = (t = this.view) === null || t === void 0 ? void 0 : t.context) !== null && e !== void 0 ? e : Ci.default;
  }
  /**
   * Indicates whether the controller is bound.
   */
  get isBound() {
    var t, e;
    return (e = (t = this.view) === null || t === void 0 ? void 0 : t.isBound) !== null && e !== void 0 ? e : !1;
  }
  /**
   * Indicates how the source's lifetime relates to the controller's lifetime.
   */
  get sourceLifetime() {
    var t;
    return (t = this.view) === null || t === void 0 ? void 0 : t.sourceLifetime;
  }
  /**
   * Gets/sets the template used to render the component.
   * @remarks
   * This value can only be accurately read after connect but can be set at any time.
   */
  get template() {
    var t;
    if (this._template === null) {
      const e = this.definition;
      this.source.resolveTemplate ? this._template = this.source.resolveTemplate() : e.template && (this._template = (t = e.template) !== null && t !== void 0 ? t : null);
    }
    return this._template;
  }
  set template(t) {
    this._template !== t && (this._template = t, this.needsInitialization || this.renderTemplate(t));
  }
  /**
   * The shadow root options for the component.
   */
  get shadowOptions() {
    return this._shadowRootOptions;
  }
  set shadowOptions(t) {
    if (this._shadowRootOptions === void 0 && t !== void 0) {
      this._shadowRootOptions = t;
      let e = this.source.shadowRoot;
      e ? this.hasExistingShadowRoot = !0 : (e = this.source.attachShadow(t), t.mode === "closed" && Ya.set(this.source, e));
    }
  }
  /**
   * The main set of styles used for the component, independent
   * of any dynamically added styles.
   */
  get mainStyles() {
    var t;
    if (this._mainStyles === null) {
      const e = this.definition;
      this.source.resolveStyles ? this._mainStyles = this.source.resolveStyles() : e.styles && (this._mainStyles = (t = e.styles) !== null && t !== void 0 ? t : null);
    }
    return this._mainStyles;
  }
  set mainStyles(t) {
    this._mainStyles !== t && (this._mainStyles !== null && this.removeStyles(this._mainStyles), this._mainStyles = t, this.needsInitialization || this.addStyles(t));
  }
  /**
   * Creates a Controller to control the specified element.
   * @param element - The element to be controlled by this controller.
   * @param definition - The element definition metadata that instructs this
   * controller in how to handle rendering and other platform integrations.
   * @internal
   */
  constructor(t, e) {
    this.boundObservables = null, this.needsInitialization = !0, this.hasExistingShadowRoot = !1, this.isPrerendered = new Promise((s) => {
      this._resolvePrerendered = s;
    }), this.isHydrated = new Promise((s) => {
      this._resolveHydrated = s;
    }), this._template = null, this.stage = jt.disconnected, this.guardBehaviorConnection = !1, this.behaviors = null, this.behaviorsConnected = !1, this._mainStyles = null, this.$fastController = this, this.view = null, this._notifier = new ja(t), this.source = t, this.definition = e, this.shadowOptions = e.shadowOptions;
    const i = Reflect.getPrototypeOf(t), r = i === null ? [] : z.getAccessors(i);
    if (r.length > 0) {
      const s = this.boundObservables = /* @__PURE__ */ Object.create(null);
      for (let n = 0, a = r.length; n < a; ++n) {
        const d = r[n].name, c = t[d];
        c !== void 0 && (delete t[d], s[d] = c);
      }
      Object.keys(s).length === 0 && (this.boundObservables = null);
    }
    this.captureBoundObservables();
  }
  /**
   * The subject that subscribers will receive notifications for.
   */
  get subject() {
    return this._notifier.subject;
  }
  /**
   * Notifies all subscribers of a property change.
   * @param args - The property name that changed.
   */
  notify(t) {
    this._notifier.notify(t);
  }
  /**
   * Subscribes to notification of changes in the element's state.
   * @param subscriber - The object that is subscribing for change notification.
   * @param propertyToWatch - The name of the property to watch for changes.
   */
  subscribe(t, e) {
    this._notifier.subscribe(t, e);
  }
  /**
   * Unsubscribes from notification of changes in the element's state.
   * @param subscriber - The object that is unsubscribing from change notification.
   * @param propertyToUnwatch - The name of the property to unsubscribe from.
   */
  unsubscribe(t, e) {
    this._notifier.unsubscribe(t, e);
  }
  /**
   * Registers an unbind handler with the controller.
   * @param behavior - An object to call when the controller unbinds.
   */
  onUnbind(t) {
    var e;
    (e = this.view) === null || e === void 0 || e.onUnbind(t);
  }
  /**
   * Adds the behavior to the component.
   * @param behavior - The behavior to add.
   */
  addBehavior(t) {
    var e, i;
    const r = (e = this.behaviors) !== null && e !== void 0 ? e : this.behaviors = /* @__PURE__ */ new Map(), s = (i = r.get(t)) !== null && i !== void 0 ? i : 0;
    s === 0 ? (r.set(t, 1), t.addedCallback && t.addedCallback(this), t.connectedCallback && !this.guardBehaviorConnection && (this.stage === jt.connected || this.stage === jt.connecting) && t.connectedCallback(this)) : r.set(t, s + 1);
  }
  /**
   * Removes the behavior from the component.
   * @param behavior - The behavior to remove.
   * @param force - Forces removal even if this behavior was added more than once.
   */
  removeBehavior(t, e = !1) {
    const i = this.behaviors;
    if (i === null)
      return;
    const r = i.get(t);
    r !== void 0 && (r === 1 || e ? (i.delete(t), t.disconnectedCallback && this.stage !== jt.disconnected && t.disconnectedCallback(this), t.removedCallback && t.removedCallback(this)) : i.set(t, r - 1));
  }
  /**
   * Adds styles to this element. Providing an HTMLStyleElement will attach the element instance to the shadowRoot.
   * @param styles - The styles to add.
   */
  addStyles(t) {
    var e;
    if (!t)
      return;
    const i = this.source;
    t instanceof HTMLElement ? ((e = cr(i)) !== null && e !== void 0 ? e : this.source).append(t) : t.isAttachedTo(i) || t.addStylesTo(i);
  }
  /**
   * Removes styles from this element. Providing an HTMLStyleElement will detach the element instance from the shadowRoot.
   * @param styles - the styles to remove.
   */
  removeStyles(t) {
    var e;
    if (!t)
      return;
    const i = this.source;
    t instanceof HTMLElement ? ((e = cr(i)) !== null && e !== void 0 ? e : i).removeChild(t) : t.isAttachedTo(i) && t.removeStylesFrom(i);
  }
  /**
   * Runs connected lifecycle behavior on the associated element.
   */
  connect() {
    this.stage === jt.disconnected && (this.stage = jt.connecting, this.captureBoundObservables(), this.syncLateAttributes(), this.observeLateAttributes(), this.bindObservables(), this.connectBehaviors(), this.needsInitialization ? (this.renderTemplate(this.template), this.addStyles(this.mainStyles), this.needsInitialization = !1) : this.view !== null && this.view.bind(this.source), this.stage = jt.connected, z.notify(this, ys));
  }
  /**
   * Binds any observables that were set before upgrade.
   */
  bindObservables() {
    if (this.boundObservables !== null) {
      const t = this.source, e = this.boundObservables, i = Object.keys(e);
      for (let r = 0, s = i.length; r < s; ++r) {
        const n = i[r];
        t[n] = e[n];
      }
      this.boundObservables = null;
    }
  }
  /**
   * Captures own-properties that shadow observable accessors on the prototype so
   * they can be rebound through the accessor before rendering.
   */
  captureBoundObservables() {
    const t = this.source, e = Object.getOwnPropertyNames(t), i = (s) => {
      let n = Reflect.getPrototypeOf(t);
      for (; n !== null; ) {
        const a = Reflect.getOwnPropertyDescriptor(n, s);
        if (a?.get || a?.set)
          return !0;
        n = Reflect.getPrototypeOf(n);
      }
      return !1;
    };
    let r = this.boundObservables;
    for (let s = 0, n = e.length; s < n; ++s) {
      const a = e[s], d = a[0] === "_" ? a.slice(1) : a;
      if (!i(d))
        continue;
      const c = t[d], l = a !== d, h = c !== null && typeof c == "object" && !c?.$isProxy && !(Array.isArray(c) && c?.$fastController);
      if (c === void 0) {
        l || delete t[a];
        continue;
      }
      l && !h || (delete t[a], (r ?? (r = this.boundObservables = /* @__PURE__ */ Object.create(null)))[d] = c);
    }
  }
  /**
   * Synchronizes late-defined attribute-map attributes from the live DOM to the
   * associated property values before the initial render occurs.
   */
  syncLateAttributes() {
    const t = xs(this.definition);
    if (t !== null)
      for (const e of Object.keys(t))
        this.source.hasAttribute(e) && this.onAttributeChangedCallback(e, null, this.source.getAttribute(e));
  }
  /**
   * Observes late-defined attribute-map attributes that the platform does not
   * surface through attributeChangedCallback because they were added after
   * customElements.define() completed.
   */
  observeLateAttributes() {
    const t = xs(this.definition);
    if (t === null)
      return;
    const e = this.source;
    e[$s] === void 0 && (e[$s] = new MutationObserver((i) => {
      const r = e.$fastController, s = xs(r.definition);
      if (s !== null)
        for (let n = 0, a = i.length; n < a; ++n) {
          const d = i[n].attributeName;
          d === null || s[d] === void 0 || r.onAttributeChangedCallback(d, null, e.getAttribute(d));
        }
    }), e[$s].observe(e, {
      attributes: !0,
      attributeFilter: Object.keys(t)
    }));
  }
  /**
   * Connects any existing behaviors on the associated element.
   */
  connectBehaviors() {
    if (this.behaviorsConnected === !1) {
      const t = this.behaviors;
      if (t !== null) {
        this.guardBehaviorConnection = !0;
        for (const e of t.keys())
          e.connectedCallback && e.connectedCallback(this);
        this.guardBehaviorConnection = !1;
      }
      this.behaviorsConnected = !0;
    }
  }
  /**
   * Disconnects any behaviors on the associated element.
   */
  disconnectBehaviors() {
    if (this.behaviorsConnected === !0) {
      const t = this.behaviors;
      if (t !== null)
        for (const e of t.keys())
          e.disconnectedCallback && e.disconnectedCallback(this);
      this.behaviorsConnected = !1;
    }
  }
  /**
   * Runs disconnected lifecycle behavior on the associated element.
   */
  disconnect() {
    this.stage === jt.connected && (this.stage = jt.disconnecting, z.notify(this, ys), this.view !== null && this.view.unbind(), this.disconnectBehaviors(), this.stage = jt.disconnected);
  }
  /**
   * Runs the attribute changed callback for the associated element.
   * @param name - The name of the attribute that changed.
   * @param oldValue - The previous value of the attribute.
   * @param newValue - The new value of the attribute.
   */
  onAttributeChangedCallback(t, e, i) {
    const r = this.definition.attributeLookup[t];
    r !== void 0 && r.onAttributeChangedCallback(this.source, i);
  }
  /**
   * Emits a custom HTML event.
   * @param type - The type name of the event.
   * @param detail - The event detail object to send with the event.
   * @param options - The event options. By default bubbles and composed.
   * @remarks
   * Only emits events if connected.
   */
  emit(t, e, i) {
    return this.stage === jt.connected ? this.source.dispatchEvent(new CustomEvent(t, Object.assign(Object.assign({ detail: e }, Oc), i))) : !1;
  }
  /**
   * Renders the provided template to the element.
   *
   * @param template - The template to render.
   * @remarks
   * If `null` is provided, any existing view will be removed.
   */
  renderTemplate(t) {
    var e;
    const i = this.source, r = (e = cr(i)) !== null && e !== void 0 ? e : i;
    if (this.view !== null)
      this.view.dispose(), this.view = null;
    else if ((!this.needsInitialization || this.hasExistingShadowRoot) && (!this.hasExistingShadowRoot || !this.needsInitialization))
      for (let s = r.firstChild; s !== null; s = r.firstChild)
        r.removeChild(s);
    if (t) {
      const s = this.hasExistingShadowRoot && this.needsInitialization;
      let n = !1;
      s && fe.hydrationHook && (n = fe.hydrationHook(this, t, i, r)), n || this.renderClientSide(t, i, r), this._resolvePrerendered(s), this._resolveHydrated(n);
    } else this.needsInitialization && (this._resolvePrerendered(!1), this._resolveHydrated(!1));
  }
  /**
   * Standard client-side render: clears any stale content, clones the
   * compiled fragment, binds, and appends to the host.
   */
  renderClientSide(t, e, i) {
    if (this.hasExistingShadowRoot) {
      for (let r = i.firstChild; r !== null; r = i.firstChild)
        i.removeChild(r);
      this.hasExistingShadowRoot = !1;
    }
    this.view = t.render(e, i, e), this.view.sourceLifetime = Fr.coupled;
  }
  /**
   * Locates or creates a controller for the specified element.
   * @param element - The element to return the controller for.
   * @param override - Reset the controller even if one has been defined.
   * @remarks
   * The specified element must have a {@link FASTElementDefinition}
   * registered either through the use of the {@link customElement}
   * decorator or a call to `FASTElement.define`.
   */
  static forCustomElement(t, e = !1) {
    const i = t.$fastController;
    if (i !== void 0 && !e)
      return i;
    const r = Be.getForInstance(t);
    if (r === void 0)
      throw te.error(Tt.missingElementDefinition);
    return z.getNotifier(r).subscribe({
      handleChange: () => {
        fe.forCustomElement(t, !0), t.$fastController.connect();
      }
    }, "template"), z.getNotifier(r).subscribe({
      handleChange: () => {
        fe.forCustomElement(t, !0), t.$fastController.connect();
      }
    }, "shadowOptions"), t.$fastController = new ia(t, r);
  }
  /**
   * Sets the strategy that ElementController.forCustomElement uses to construct
   * ElementController instances for an element.
   * @param strategy - The strategy to use.
   */
  static setStrategy(t) {
    ia = t;
  }
  /**
   * Installs the hydration hook. Called by enableHydration().
   * @internal
   */
  static installHydrationHook(t) {
    fe.hydrationHook = t;
  }
}
fe.hydrationHook = null;
Co(fe);
fe.setStrategy(fe);
function $r(o) {
  var t;
  return "adoptedStyleSheets" in o ? o : (t = cr(o)) !== null && t !== void 0 ? t : o.getRootNode();
}
class Hr {
  constructor(t) {
    const e = Hr.styleSheetCache;
    this.sheets = t.map((i) => {
      if (i instanceof CSSStyleSheet)
        return i;
      let r = e.get(i);
      return r === void 0 && (r = new CSSStyleSheet(), r.replaceSync(i), e.set(i, r)), r;
    });
  }
  addStylesTo(t) {
    Ka($r(t), this.sheets);
  }
  removeStylesFrom(t) {
    Za($r(t), this.sheets);
  }
}
Hr.styleSheetCache = /* @__PURE__ */ new Map();
let Rc = 0;
const Dc = () => `fast-${++Rc}`;
function ra(o) {
  return o === document ? document.body : o;
}
class Vc {
  constructor(t) {
    this.styles = t, this.styleClass = Dc();
  }
  addStylesTo(t) {
    t = ra($r(t));
    const e = this.styles, i = this.styleClass;
    for (let r = 0; r < e.length; r++) {
      const s = document.createElement("style");
      s.innerHTML = e[r], s.className = i, t.append(s);
    }
  }
  removeStylesFrom(t) {
    t = ra($r(t));
    const e = t.querySelectorAll(`.${this.styleClass}`);
    for (let i = 0, r = e.length; i < r; ++i)
      t.removeChild(e[i]);
  }
}
let Ka = (o, t) => {
  o.adoptedStyleSheets = [...o.adoptedStyleSheets, ...t];
}, Za = (o, t) => {
  o.adoptedStyleSheets = o.adoptedStyleSheets.filter((e) => t.indexOf(e) === -1);
};
if (Lt.supportsAdoptedStyleSheets) {
  try {
    document.adoptedStyleSheets.push(), document.adoptedStyleSheets.splice(), Ka = (o, t) => {
      o.adoptedStyleSheets.push(...t);
    }, Za = (o, t) => {
      for (const e of t) {
        const i = o.adoptedStyleSheets.indexOf(e);
        i !== -1 && o.adoptedStyleSheets.splice(i, 1);
      }
    };
  } catch {
  }
  Lt.setDefaultStrategy(Hr);
} else
  Lt.setDefaultStrategy(Vc);
function Ja(o) {
  const t = class extends o {
    constructor() {
      super(), fe.forCustomElement(this);
    }
    $emit(e, i, r) {
      return this.$fastController.emit(e, i, r);
    }
    connectedCallback() {
      this.$fastController.connect();
    }
    disconnectedCallback() {
      this.$fastController.disconnect();
    }
    attributeChangedCallback(e, i, r) {
      this.$fastController.onAttributeChangedCallback(e, i, r);
    }
  };
  return Be.registerBaseType(t), t;
}
function jc(o) {
  return typeof o?.then == "function";
}
function Wc(o, t, e) {
  return Array.isArray(t) && (e = t, t = void 0), (Oi(o) ? Be.compose(o, t) : Be.compose(this, o)).then((r) => {
    Ua(r, r.registry, e);
    const s = Ga(r);
    return jc(s) ? s.then(() => r.define().type) : r.define().type;
  });
}
function qc(o) {
  return Ja(o);
}
const T = Object.assign(Ja(HTMLElement), {
  /**
   * Creates a new FASTElement base class inherited from the
   * provided base type.
   * @param BaseType - The base element type to inherit from.
   */
  from: qc,
  /**
   * Defines a platform custom element based on the provided type and definition.
   * @param type - The custom element type to define.
   * @param nameOrDef - The name of the element to define or a definition object
   * that describes the element to define.
   */
  define: Wc
});
function ie(o, t, e) {
  return Object.assign({}, e, {
    get() {
      return z.trackVolatile(), e.get.apply(this);
    }
  });
}
const ks = nn(), Qa = Object.freeze({
  /**
   * Gets the directive definition associated with the instance.
   * @param instance - The directive instance to retrieve the definition for.
   */
  getForInstance: ks.getForInstance,
  /**
   * Gets the directive definition associated with the specified type.
   * @param type - The directive type to retrieve the definition for.
   */
  getByType: ks.getByType,
  /**
   * Defines a CSSDirective.
   * @param type - The type to define as a directive.
   */
  define(o) {
    return ks.register({ type: o }), o;
  }
});
function tl(o, t) {
  const e = [];
  let i = "";
  for (let r = 0, s = o.length - 1; r < s; ++r) {
    i += o[r];
    let n = t[r];
    Qa.getForInstance(n) !== void 0 && (n = n.createCSS()), n instanceof Lt || n instanceof CSSStyleSheet ? (i.trim() !== "" && (e.push(i), i = ""), e.push(n)) : i += n;
  }
  return i += o[o.length - 1], i.trim() !== "" && e.push(i), e;
}
const S = ((o, ...t) => new Lt(tl(o, t)));
class el {
  constructor(t) {
    this.value = t.length === 0 ? "" : t.length === 1 ? t[0] : new Lt(t);
  }
  createCSS() {
    return this.value;
  }
}
Qa.define(el);
S.partial = (o, ...t) => new el(tl(o, t));
const ln = `fast-${Math.random().toString(36).substring(2, 8)}`, hr = `${ln}{`, ki = `}${ln}`, Xc = ki.length;
let Uc = 0;
const dn = () => `${ln}-${++Uc}`, ol = Object.freeze({
  /**
   * Creates a placeholder string suitable for marking out a location *within*
   * an attribute value or HTML content.
   * @param index - The directive index to create the placeholder for.
   * @remarks
   * Used internally by binding directives.
   */
  interpolation: (o) => `${hr}${o}${ki}`,
  /**
   * Creates a placeholder that manifests itself as an attribute on an
   * element.
   * @param attributeName - The name of the custom attribute.
   * @param index - The directive index to create the placeholder for.
   * @remarks
   * Used internally by attribute directives such as `ref`, `slotted`, and `children`.
   */
  attribute: (o) => `${dn()}="${hr}${o}${ki}"`,
  /**
   * Creates a placeholder that manifests itself as a marker within the DOM structure.
   * @param index - The directive index to create the placeholder for.
   * @remarks
   * Used internally by structural directives such as `repeat`.
   */
  comment: (o) => `<!--${hr}${o}${ki}-->`
}), Or = Object.freeze({
  /**
   * Parses text content or HTML attribute content, separating out the static strings
   * from the directives.
   * @param value - The content or attribute string to parse.
   * @param factories - A list of directives to search for in the string.
   * @returns A heterogeneous array of static strings interspersed with
   * directives or null if no directives are found in the string.
   */
  parse(o, t) {
    const e = o.split(hr);
    if (e.length === 1)
      return null;
    const i = [];
    for (let r = 0, s = e.length; r < s; ++r) {
      const n = e[r], a = n.indexOf(ki);
      let d;
      if (a === -1)
        d = n;
      else {
        const c = n.substring(0, a);
        i.push(t[c]), d = n.substring(a + Xc);
      }
      d !== "" && i.push(d);
    }
    return i;
  }
}), ws = nn(), Ee = Object.freeze({
  /**
   * Gets the directive definition associated with the instance.
   * @param instance - The directive instance to retrieve the definition for.
   */
  getForInstance: ws.getForInstance,
  /**
   * Gets the directive definition associated with the specified type.
   * @param type - The directive type to retrieve the definition for.
   */
  getByType: ws.getByType,
  /**
   * Defines an HTMLDirective based on the options.
   * @param type - The type to define as a directive.
   * @param options - Options that specify the directive's application.
   */
  define(o, t) {
    return t = t || {}, t.type = o, ws.register(t), o;
  },
  /**
   * Determines the DOM aspect type for a directive based on attribute name prefix.
   * The prefix convention maps to aspect types as follows:
   *   - No prefix (e.g. "class")  → DOMAspect.attribute
   *   - ":" prefix (e.g. ":value") → DOMAspect.property (":classList" → DOMAspect.tokenList)
   *   - "?" prefix (e.g. "?disabled") → DOMAspect.booleanAttribute
   *   - `@` prefix (e.g. `@click`) → DOMAspect.event
   *   - Falsy or absent value → DOMAspect.content (see remarks)
   * @param directive - The directive to assign the aspect to.
   * @param value - The value to base the aspect determination on.
   * @remarks
   * If a falsy value is provided, then the content aspect will be assigned.
   */
  assignAspect(o, t) {
    if (!t) {
      o.aspectType = wt.content;
      return;
    }
    switch (o.sourceAspect = t, t[0]) {
      case ":":
        o.targetAspect = t.substring(1), o.aspectType = o.targetAspect === "classList" ? wt.tokenList : wt.property;
        break;
      case "?":
        o.targetAspect = t.substring(1), o.aspectType = wt.booleanAttribute;
        break;
      case "@":
        o.targetAspect = t.substring(1), o.aspectType = wt.event;
        break;
      default:
        o.targetAspect = t, o.aspectType = wt.attribute;
        break;
    }
  }
});
class cn {
  /**
   * Creates an instance of RefDirective.
   * @param options - The options to use in configuring the directive.
   */
  constructor(t) {
    this.options = t;
  }
  /**
   * Creates a placeholder string based on the directive's index within the template.
   * @param index - The index of the directive within the template.
   * @remarks
   * Creates a custom attribute placeholder.
   */
  createHTML(t) {
    return ol.attribute(t(this));
  }
  /**
   * Creates a behavior.
   * @param targets - The targets available for behaviors to be attached to.
   */
  createBehavior() {
    return this;
  }
}
Co(cn);
const Gc = (o) => o.nodeType === 1, Bi = (o) => o ? (t) => t.nodeType === 1 && t.matches(o) : Gc;
class Yc extends cn {
  /**
   * The unique id of the factory.
   */
  get id() {
    return this._id;
  }
  set id(t) {
    this._id = t, this._controllerProperty = `${t}-c`;
  }
  /**
   * Bind this behavior to the source.
   * @param source - The source to bind to.
   * @param context - The execution context that the binding is operating within.
   * @param targets - The targets that behaviors in a view can attach to.
   */
  bind(t) {
    const e = t.targets[this.targetNodeId];
    e[this._controllerProperty] = t, this.updateTarget(t.source, this.computeNodes(e)), this.observe(e), t.onUnbind(this);
  }
  /**
   * Unbinds this behavior from the source.
   * @param source - The source to unbind from.
   * @param context - The execution context that the binding is operating within.
   * @param targets - The targets that behaviors in a view can attach to.
   */
  unbind(t) {
    const e = t.targets[this.targetNodeId];
    this.updateTarget(t.source, kc), this.disconnect(e), e[this._controllerProperty] = null;
  }
  /**
   * Gets the data source for the target.
   * @param target - The target to get the source for.
   * @returns The source.
   */
  getSource(t) {
    return t[this._controllerProperty].source;
  }
  /**
   * Updates the source property with the computed nodes.
   * @param source - The source object to assign the nodes property to.
   * @param value - The nodes to assign to the source object property.
   */
  updateTarget(t, e) {
    t[this.options.property] = e;
  }
  /**
   * Computes the set of nodes that should be assigned to the source property.
   * @param target - The target to compute the nodes for.
   * @returns The computed nodes.
   * @remarks
   * Applies filters if provided.
   */
  computeNodes(t) {
    let e = this.getNodes(t);
    return "filter" in this.options && (e = e.filter(this.options.filter)), e;
  }
}
const sa = /fe-b\$\$start\$\$(\d+)\$\$(.+)\$\$fe-b/, Kc = /fe-b\$\$end\$\$(\d+)\$\$(.+)\$\$fe-b/, Zc = /fe-repeat\$\$start\$\$(\d+)\$\$fe-repeat/, Jc = /fe-repeat\$\$end\$\$(\d+)\$\$fe-repeat/, Qc = /^(?:.{0,1000})fe-eb\$\$start\$\$(.+?)\$\$fe-eb/, th = /fe-eb\$\$end\$\$(.{0,1000})\$\$fe-eb(?:.{0,1000})$/;
function na(o) {
  return o && o.nodeType === Node.COMMENT_NODE;
}
const pe = Object.freeze({
  // Single attribute marker format (count only)
  attributeMarkerName: "data-fe",
  legacyAttributeMarkerName: "data-fe-b",
  legacyCompactAttributeMarkerName: "data-fe-c",
  // Content binding markers (no arguments)
  contentBindingStartMarker() {
    return "fe:b";
  },
  contentBindingEndMarker() {
    return "fe:/b";
  },
  // Repeat item markers (no arguments)
  repeatStartMarker() {
    return "fe:r";
  },
  repeatEndMarker() {
    return "fe:/r";
  },
  // Element boundary markers (no arguments)
  elementBoundaryStartMarker() {
    return "fe:e";
  },
  elementBoundaryEndMarker() {
    return "fe:/e";
  },
  // Detection — simple string equality
  isContentBindingStartMarker(o) {
    return o === "fe:b" || sa.test(o);
  },
  isContentBindingEndMarker(o) {
    return o === "fe:/b" || Kc.test(o);
  },
  isRepeatViewStartMarker(o) {
    return o === "fe:r" || Zc.test(o);
  },
  isRepeatViewEndMarker(o) {
    return o === "fe:/r" || Jc.test(o);
  },
  isElementBoundaryStartMarker(o) {
    return na(o) && (o.data === "fe:e" || Qc.test(o.data));
  },
  isElementBoundaryEndMarker(o) {
    return na(o) && (o.data === "fe:/e" || th.test(o.data));
  },
  /**
   * Returns the count of attribute bindings on the element, or null
   * if no attribute binding marker is present.
   *
   * Parses the `data-fe="N"` attribute format where N is the count
   * of attribute binding factories targeting this element.
   */
  parseAttributeBindingCount(o) {
    const t = o.getAttribute(this.attributeMarkerName);
    if (t === null)
      return null;
    const e = t.trim();
    if (!/^\d+$/.test(e))
      throw te.error(Tt.invalidHydrationAttributeMarker);
    const i = parseInt(e, 10);
    if (i < 1)
      throw te.error(Tt.invalidHydrationAttributeMarker);
    return i;
  },
  parseLegacyAttributeBindingIndices(o) {
    const t = [], e = o.getAttribute(this.legacyAttributeMarkerName);
    if (e !== null)
      for (const s of e.trim().split(/\s+/)) {
        if (s === "")
          continue;
        const n = Number(s);
        if (!Number.isInteger(n) || n < 0)
          throw te.error(Tt.invalidHydrationAttributeMarker);
        t.push(n);
      }
    const i = `${this.legacyAttributeMarkerName}-`, r = `${this.legacyCompactAttributeMarkerName}-`;
    for (const s of o.getAttributeNames())
      if (s.startsWith(i)) {
        const n = Number(s.slice(i.length));
        if (!Number.isInteger(n) || n < 0)
          throw te.error(Tt.invalidHydrationAttributeMarker);
        t.push(n);
      } else if (s.startsWith(r)) {
        const [n, a] = s.slice(r.length).split("-").map((d) => Number(d));
        if (!Number.isInteger(n) || !Number.isInteger(a) || n < 0 || a < 1)
          throw te.error(Tt.invalidHydrationAttributeMarker);
        for (let d = 0; d < a; d++)
          t.push(n + d);
      }
    return t.length === 0 ? null : t;
  },
  removeLegacyAttributeBindingMarkers(o) {
    o.removeAttribute(this.legacyAttributeMarkerName);
    for (const t of o.getAttributeNames())
      (t.startsWith(`${this.legacyAttributeMarkerName}-`) || t.startsWith(`${this.legacyCompactAttributeMarkerName}-`)) && o.removeAttribute(t);
  },
  parseLegacyContentBindingStartIndex(o) {
    return eh(sa, o);
  }
});
function eh(o, t) {
  const e = o.exec(t);
  return e === null ? null : Number(e[1]);
}
const kr = Symbol.for("fe-hydration");
function aa(o) {
  return o[kr] === kr;
}
const oh = "unknown";
function ih(o, t) {
  const e = t ? `: ${t}` : "";
  return `Hydration mismatch in <${o}>${e}. Install hydrationDebugger() from "@microsoft/fast-element/hydration.js" and pass it as enableHydration({ debugger: hydrationDebugger() }) for an "Expected / Received" report including the SSR HTML snippet.`;
}
const rh = "content following `<!--fe:b-->` content binding marker", sh = "matching `<!--fe:/b-->` content binding close marker", nh = "matching `<!--fe:/e-->` element boundary close marker";
function la(o) {
  return `no more attribute bindings (template defines ${o})`;
}
function ah(o) {
  return `no more content bindings (template defines ${o})`;
}
function da(o, t) {
  const e = (o ?? oh).toLowerCase();
  return ih(e, t);
}
const lh = {
  formatBindingMismatch(o, t, e, i) {
    return {
      message: da(i, void 0)
    };
  },
  formatStructuralError(o, t, e) {
    return {
      message: da(t, e)
    };
  }
};
let dh = lh;
function xo() {
  return dh;
}
function yo(o) {
  var t;
  return o ? (t = o.getRootNode().host) === null || t === void 0 ? void 0 : t.nodeName : void 0;
}
class $o extends Error {
  constructor(t, e, i, r, s) {
    super(t), this.factories = e, this.node = i, this.expected = r, this.received = s;
  }
}
function hn(o) {
  return o.nodeType === Node.COMMENT_NODE;
}
function il(o) {
  return o.nodeType === Node.TEXT_NODE;
}
function rl(o, t) {
  const e = document.createRange();
  return e.setStart(o, 0), e.setEnd(t, hn(t) || il(t) ? t.data.length : t.childNodes.length), e;
}
function ch(o, t, e) {
  const i = rl(o, t), r = i.commonAncestorContainer, s = document.createTreeWalker(r, NodeFilter.SHOW_ELEMENT + NodeFilter.SHOW_COMMENT + NodeFilter.SHOW_TEXT, {
    acceptNode(h) {
      return i.comparePoint(h, 0) === 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  }), n = {}, a = {}, d = ph(e);
  let c = d, l = s.currentNode = o;
  for (; l !== null; ) {
    switch (l.nodeType) {
      case Node.ELEMENT_NODE: {
        const h = l, y = pe.parseLegacyAttributeBindingIndices(h);
        if (y !== null) {
          for (const w of y) {
            const N = w + d, V = e[N];
            if (!V) {
              const Rt = la(e.length), we = xo().formatStructuralError(l, yo(l), Rt);
              throw new $o(we.message, e, h, we.expected, we.received);
            }
            Ei(V, l, n), c = Math.max(c, N + 1);
          }
          pe.removeLegacyAttributeBindingMarkers(h);
          break;
        }
        const g = pe.parseAttributeBindingCount(h);
        if (g !== null) {
          for (let w = 0; w < g; w++) {
            const N = e[c++];
            if (!N) {
              const V = la(e.length), Rt = xo().formatStructuralError(l, yo(l), V);
              throw new $o(Rt.message, e, l, Rt.expected, Rt.received);
            }
            Ei(N, l, n);
          }
          h.removeAttribute(pe.attributeMarkerName);
        }
        break;
      }
      case Node.COMMENT_NODE: {
        const h = l.data;
        if (pe.isElementBoundaryStartMarker(l))
          l.data = "", uh(s, e, l);
        else if (pe.isContentBindingStartMarker(h)) {
          const y = pe.parseLegacyContentBindingStartIndex(h), g = y === null ? c++ : y + d, w = e[g];
          if (c = Math.max(c, g + 1), !w) {
            const N = ah(e.length), V = xo().formatStructuralError(l, yo(l), N);
            throw new $o(V.message, e, l, V.expected, V.received);
          }
          hh(l, s, w, e, n, a);
        }
        break;
      }
    }
    l = s.nextNode();
  }
  return i.detach(), { targets: n, boundaries: a };
}
function hh(o, t, e, i, r, s) {
  const n = [];
  let a = t.nextSibling();
  if (o.data = "", a === null) {
    const l = rh, h = xo().formatStructuralError(o, yo(o), l);
    throw new $o(h.message, i, o, h.expected, h.received);
  }
  const d = a;
  let c = 0;
  for (; a !== null; ) {
    if (hn(a)) {
      if (pe.isContentBindingStartMarker(a.data))
        c++;
      else if (pe.isContentBindingEndMarker(a.data)) {
        if (c === 0)
          break;
        c--;
      }
    }
    n.push(a), a = t.nextSibling();
  }
  if (a === null) {
    const l = sh, h = xo().formatStructuralError(o, yo(o), l);
    throw new $o(h.message, i, o, h.expected, h.received);
  }
  if (a.data = "", n.length === 1 && il(n[0]))
    Ei(e, n[0], r);
  else {
    a !== d && a.previousSibling !== null && (s[e.targetNodeId] = {
      first: d,
      last: a.previousSibling
    });
    const l = a.parentNode.insertBefore(document.createTextNode(""), a);
    Ei(e, l, r);
  }
}
function uh(o, t, e) {
  let i = 0, r = o.nextSibling();
  for (; r !== null; ) {
    if (hn(r)) {
      if (pe.isElementBoundaryStartMarker(r))
        r.data = "", i++;
      else if (pe.isElementBoundaryEndMarker(r)) {
        if (i === 0) {
          r.data = "";
          return;
        }
        r.data = "", i--;
      }
    }
    r = o.nextSibling();
  }
  const s = nh, n = xo().formatStructuralError(e, yo(e), s);
  throw new $o(n.message, t, e, n.expected, n.received);
}
function ph(o) {
  let t = 0;
  for (let e = 0, i = o.length; e < i && o[e].targetNodeId === "h"; ++e)
    t++;
  return t;
}
function Ei(o, t, e) {
  if (o.targetNodeId === void 0)
    throw new Error("Factory could not be target to the node");
  e[o.targetNodeId] = t;
}
function Ds(o, t) {
  const e = o.parentNode;
  let i = o, r;
  for (; i !== t; ) {
    if (r = i.nextSibling, !r)
      throw new Error(`Unmatched first/last child inside "${t.getRootNode().host.nodeName}".`);
    e.removeChild(i), i = r;
  }
  e.removeChild(t);
}
class sl {
  constructor() {
    this.index = 0, this.length = 0;
  }
  /**
   * The current event within an event handler.
   */
  get event() {
    return Ci.getEvent();
  }
  /**
   * Indicates whether the current item within a repeat context
   * has an even index.
   */
  get isEven() {
    return this.index % 2 === 0;
  }
  /**
   * Indicates whether the current item within a repeat context
   * has an odd index.
   */
  get isOdd() {
    return this.index % 2 !== 0;
  }
  /**
   * Indicates whether the current item within a repeat context
   * is the first item in the collection.
   */
  get isFirst() {
    return this.index === 0;
  }
  /**
   * Indicates whether the current item within a repeat context
   * is somewhere in the middle of the collection.
   */
  get isInMiddle() {
    return !this.isFirst && !this.isLast;
  }
  /**
   * Indicates whether the current item within a repeat context
   * is the last item in the collection.
   */
  get isLast() {
    return this.index === this.length - 1;
  }
  /**
   * Returns the typed event detail of a custom event.
   */
  eventDetail() {
    return this.event.detail;
  }
  /**
   * Returns the typed event target of the event.
   */
  eventTarget() {
    return this.event.target;
  }
}
class Rr extends sl {
  /**
   * Constructs an instance of HTMLView.
   * @param fragment - The html fragment that contains the nodes for this view.
   * @param behaviors - The behaviors to be applied to this view.
   */
  constructor(t, e, i) {
    super(), this.fragment = t, this.factories = e, this.targets = i, this.behaviors = null, this.unbindables = [], this.source = null, this.isBound = !1, this.sourceLifetime = Fr.unknown, this._skipAttrUpdates = !1, this.isPrerendered = Promise.resolve(!1), this.isHydrated = Promise.resolve(!1), this.context = this, this.firstChild = t.firstChild, this.lastChild = t.lastChild;
  }
  /**
   * Appends the view's DOM nodes to the referenced node.
   * @param node - The parent node to append the view's DOM nodes to.
   */
  appendTo(t) {
    t.appendChild(this.fragment);
  }
  /**
   * Inserts the view's DOM nodes before the referenced node.
   * @param node - The node to insert the view's DOM before.
   */
  insertBefore(t) {
    if (this.fragment.hasChildNodes())
      t.parentNode.insertBefore(this.fragment, t);
    else {
      const e = this.lastChild;
      if (t.previousSibling === e)
        return;
      const i = t.parentNode;
      let r = this.firstChild, s;
      for (; r !== e; )
        s = r.nextSibling, i.insertBefore(r, t), r = s;
      i.insertBefore(e, t);
    }
  }
  /**
   * Removes the view's DOM nodes.
   * The nodes are not disposed and the view can later be re-inserted.
   */
  remove() {
    const t = this.fragment, e = this.lastChild;
    let i = this.firstChild, r;
    for (; i !== e; )
      r = i.nextSibling, t.appendChild(i), i = r;
    t.appendChild(e);
  }
  /**
   * Removes the view and unbinds its behaviors, disposing of DOM nodes afterward.
   * Once a view has been disposed, it cannot be inserted or bound again.
   */
  dispose() {
    Ds(this.firstChild, this.lastChild), this.unbind();
  }
  onUnbind(t) {
    this.unbindables.push(t);
  }
  /**
   * Binds a view's behaviors to its binding source.
   *
   * On the first call, this iterates through all compiled factories, calling
   * createBehavior() on each to produce a ViewBehavior instance (e.g., an
   * HTMLBindingDirective), and then immediately binds it. This is where event
   * listeners are registered, expression observers are created, and initial
   * DOM values are set.
   *
   * On subsequent calls with a new source, existing behaviors are re-bound
   * to the new data source, which re-evaluates all binding expressions and
   * updates the DOM accordingly.
   *
   * @param source - The binding source for the view's binding behaviors.
   * @param context - The execution context to run the behaviors within.
   */
  bind(t, e = this) {
    if (this.source === t && this.context === e)
      return;
    let i = this.behaviors;
    if (i === null) {
      this.source = t, this.context = e, this.behaviors = i = new Array(this.factories.length);
      const r = this.factories;
      for (let s = 0, n = r.length; s < n; ++s) {
        const a = r[s].createBehavior();
        a.bind(this), i[s] = a;
      }
    } else {
      this.source !== null && this.evaluateUnbindables(), this.isBound = !1, this.source = t, this.context = e;
      for (let r = 0, s = i.length; r < s; ++r)
        i[r].bind(this);
    }
    this.isBound = !0;
  }
  /**
   * Unbinds a view's behaviors from its binding source.
   */
  unbind() {
    !this.isBound || this.source === null || (this.evaluateUnbindables(), this.source = null, this.context = this, this.isBound = !1);
  }
  evaluateUnbindables() {
    const t = this.unbindables;
    for (let e = 0, i = t.length; e < i; ++e)
      t[e].unbind(this);
    t.length = 0;
  }
  /**
   * Efficiently disposes of a contiguous range of synthetic view instances.
   * @param views - A contiguous range of views to be disposed.
   */
  static disposeContiguousBatch(t) {
    if (t.length !== 0) {
      Ds(t[0].firstChild, t[t.length - 1].lastChild);
      for (let e = 0, i = t.length; e < i; ++e)
        t[e].unbind();
    }
  }
}
Co(Rr);
z.defineProperty(Rr.prototype, "index");
z.defineProperty(Rr.prototype, "length");
var nl;
const vi = {
  unhydrated: "unhydrated",
  hydrating: "hydrating",
  hydrated: "hydrated"
};
class fh extends Error {
  constructor(t, e, i, r, s, n) {
    super(t), this.factory = e, this.fragment = i, this.templateString = r, this.expected = s, this.received = n;
  }
}
class gh extends sl {
  get hydrationStage() {
    return this._hydrationStage;
  }
  get targets() {
    return this._targets;
  }
  get bindingViewBoundaries() {
    return this._bindingViewBoundaries;
  }
  constructor(t, e, i, r) {
    super(), this.firstChild = t, this.lastChild = e, this.sourceTemplate = i, this.hostBindingTarget = r, this[nl] = kr, this.context = this, this.source = null, this.isBound = !1, this.sourceLifetime = Fr.unknown, this.unbindables = [], this.fragment = null, this.behaviors = null, this._hydrationStage = vi.unhydrated, this._bindingViewBoundaries = {}, this._targets = {}, this.factories = i.compile().factories;
  }
  /**
   * no-op. Hydrated views are don't need to be moved from a documentFragment
   * to the target node.
   */
  insertBefore(t) {
    if (this.fragment !== null)
      if (this.fragment.hasChildNodes())
        t.parentNode.insertBefore(this.fragment, t);
      else {
        const e = this.lastChild;
        if (t.previousSibling === e)
          return;
        const i = t.parentNode;
        let r = this.firstChild, s;
        for (; r !== e; )
          s = r.nextSibling, i.insertBefore(r, t), r = s;
        i.insertBefore(e, t);
      }
  }
  /**
   * Appends the view to a node. In cases where this is called before the
   * view has been removed, the method will no-op.
   * @param node - the node to append the view to.
   */
  appendTo(t) {
    this.fragment !== null && t.appendChild(this.fragment);
  }
  remove() {
    const t = this.fragment || (this.fragment = document.createDocumentFragment()), e = this.lastChild;
    let i = this.firstChild, r;
    for (; i !== e; ) {
      if (r = i.nextSibling, !r)
        throw new Error(`Unmatched first/last child inside "${e.getRootNode().host.nodeName}".`);
      t.appendChild(i), i = r;
    }
    t.appendChild(e);
  }
  bind(t, e = this) {
    if (this.source === t && this.context === e)
      return;
    this.hydrationStage !== vi.hydrated && (this._hydrationStage = vi.hydrating);
    let i = this.behaviors;
    if (i === null) {
      this.source = t, this.context = e;
      try {
        const { targets: s, boundaries: n } = ch(this.firstChild, this.lastChild, this.factories);
        this._targets = s, this._bindingViewBoundaries = n;
      } catch (s) {
        if (s instanceof $o) {
          let n = this.sourceTemplate.html;
          typeof n != "string" && (n = n.innerHTML), s.templateString = n;
        }
        throw s;
      }
      this.behaviors = i = new Array(this.factories.length);
      const r = this.factories;
      for (let s = 0, n = r.length; s < n; ++s) {
        const a = r[s];
        if (a.targetNodeId === "h" && this.hostBindingTarget && Ei(a, this.hostBindingTarget, this._targets), a.targetNodeId in this.targets) {
          const d = a.createBehavior();
          d.bind(this), i[s] = d;
        } else {
          let d = this.sourceTemplate.html;
          typeof d != "string" && (d = d.innerHTML);
          const c = rl(this.firstChild, this.lastChild).cloneContents(), l = xo().formatBindingMismatch(a, this.firstChild, this.lastChild, yo(this.firstChild));
          throw new fh(l.message, a, c, d, l.expected, l.received);
        }
      }
    } else {
      this.source !== null && this.evaluateUnbindables(), this.isBound = !1, this.source = t, this.context = e;
      for (let r = 0, s = i.length; r < s; ++r)
        i[r].bind(this);
    }
    this.isBound = !0, this._hydrationStage = vi.hydrated;
  }
  unbind() {
    !this.isBound || this.source === null || (this.evaluateUnbindables(), this.source = null, this.context = this, this.isBound = !1);
  }
  /**
   * Removes the view and unbinds its behaviors, disposing of DOM nodes afterward.
   * Once a view has been disposed, it cannot be inserted or bound again.
   */
  dispose() {
    Ds(this.firstChild, this.lastChild), this.unbind();
  }
  onUnbind(t) {
    this.unbindables.push(t);
  }
  evaluateUnbindables() {
    const t = this.unbindables;
    for (let e = 0, i = t.length; e < i; ++e)
      t[e].unbind(this);
    t.length = 0;
  }
}
nl = kr;
Co(gh);
function mh(o) {
  return o.create !== void 0;
}
function bh(o, t, e, i) {
  if (e == null && (e = ""), mh(e)) {
    o.textContent = "";
    let r = o.$fastView;
    if (r === void 0)
      if (aa(i) && aa(e) && i.bindingViewBoundaries[this.targetNodeId] !== void 0 && i.hydrationStage !== vi.hydrated) {
        const s = i.bindingViewBoundaries[this.targetNodeId];
        r = e.hydrate(s.first, s.last);
      } else
        r = e.create();
    else
      o.$fastTemplate !== e && (r.isComposed && (r.remove(), r.unbind()), r = e.create());
    r.isComposed ? r.needsBindOnly && (r.needsBindOnly = !1, r.bind(i.source, i.context)) : (r.isComposed = !0, r.bind(i.source, i.context), r.insertBefore(o), o.$fastView = r, o.$fastTemplate = e);
  } else {
    const r = o.$fastView;
    r !== void 0 && r.isComposed && (r.isComposed = !1, r.remove(), r.needsBindOnly ? r.needsBindOnly = !1 : r.unbind()), o.textContent = e;
  }
}
function vh(o, t, e) {
  var i;
  const r = `${this.id}-t`, s = (i = o[r]) !== null && i !== void 0 ? i : o[r] = { v: 0, cv: /* @__PURE__ */ Object.create(null) }, n = s.cv;
  let a = s.v;
  const d = o[t];
  if (e != null && e.length) {
    const c = e.split(/\s+/);
    for (let l = 0, h = c.length; l < h; ++l) {
      const y = c[l];
      y !== "" && (n[y] = a, d.add(y));
    }
  }
  if (s.v = a + 1, a !== 0) {
    a -= 1;
    for (const c in n)
      n[c] === a && d.remove(c);
  }
}
const xh = {
  [wt.attribute]: Ro.setAttribute,
  [wt.booleanAttribute]: Ro.setBooleanAttribute,
  [wt.property]: (o, t, e) => o[t] = e,
  [wt.content]: bh,
  [wt.tokenList]: vh,
  [wt.event]: () => {
  }
};
class Lo {
  /**
   * Creates an instance of HTMLBindingDirective.
   * @param dataBinding - The binding configuration to apply.
   */
  constructor(t) {
    this.updateTarget = null, this.aspectType = wt.content, this.dataBinding = t;
  }
  /**
   * Creates HTML to be used within a template.
   * @param add - Can be used to add  behavior factories to a template.
   */
  createHTML(t) {
    return ol.interpolation(t(this));
  }
  /**
   * Creates a behavior.
   */
  createBehavior() {
    var t;
    if (this.updateTarget === null) {
      const e = xh[this.aspectType], i = (t = this.dataBinding.policy) !== null && t !== void 0 ? t : this.policy;
      if (!e)
        throw te.error(Tt.unsupportedBindingBehavior);
      this.data = `${this.id}-d`, this.updateTarget = i.protect(this.targetTagName, this.aspectType, this.targetAspect, e);
    }
    return this;
  }
  /**
   * Attaches this binding to its target DOM node.
   * - For events: stores the controller reference on the target element and registers
   *   this directive as the EventListener via addEventListener. The directive's
   *   handleEvent() method will be called when the event fires.
   * - For content bindings: registers an unbind handler, then falls through to the
   *   default path.
   * - For all non-event bindings: creates (or reuses) an ExpressionObserver, evaluates
   *   the binding expression, and applies the result to the DOM via the updateTarget
   *   sink function. The observer will call handleChange() on future data changes.
   * @internal
   */
  bind(t) {
    var e;
    const i = t.targets[this.targetNodeId];
    switch (this.aspectType) {
      case wt.event:
        i[this.data] = t, i.addEventListener(this.targetAspect, this, this.dataBinding.options);
        break;
      case wt.content:
        t.onUnbind(this);
      // intentional fall through
      default: {
        const r = (e = i[this.data]) !== null && e !== void 0 ? e : i[this.data] = this.dataBinding.createObserver(this, this);
        r.target = i, r.controller = t;
        const s = r.bind(t);
        if (t._skipAttrUpdates && (this.aspectType === wt.attribute || this.aspectType === wt.booleanAttribute))
          break;
        this.updateTarget(i, this.targetAspect, s, t);
        break;
      }
    }
  }
  /** @internal */
  unbind(t) {
    const i = t.targets[this.targetNodeId].$fastView;
    i !== void 0 && i.isComposed && (i.unbind(), i.needsBindOnly = !0);
  }
  /**
   * Implements the EventListener interface. When a DOM event fires on the target
   * element, this method retrieves the ViewController stored on the element,
   * sets the event on the ExecutionContext so `c.event` is available to the
   * binding expression, and evaluates the expression. If the expression returns
   * anything other than `true`, the event's default action is prevented.
   * @internal
   */
  handleEvent(t) {
    const e = t.currentTarget[this.data];
    if (e.isBound) {
      Ci.setEvent(t);
      const i = this.dataBinding.evaluate(e.source, e.context);
      Ci.setEvent(null), i !== !0 && t.preventDefault();
    }
  }
  /**
   * Called by the ExpressionObserver when a tracked dependency changes.
   * Re-evaluates the binding expression via observer.bind() and pushes
   * the new value to the DOM through the updateTarget sink function.
   * This is the reactive update path that keeps the DOM in sync with data.
   *
   * Guards against stale notifications: when a view is unbound (e.g., after
   * a parent `when` directive tears down a child element), coupled-lifetime
   * observers may still hold active subscriptions. If a property change fires
   * on the source element while the view is inactive, this guard prevents
   * the binding expression from evaluating with a null source.
   * @internal
   */
  handleChange(t, e) {
    const i = e.controller;
    if (!i.isBound)
      return;
    const r = e.target;
    this.updateTarget(r, this.targetAspect, e.bind(i), i);
  }
}
Ee.define(Lo, { aspected: !0 });
const al = (o, t) => `${o}.${t}`, ca = {}, Ae = {
  index: 0,
  node: null
};
function ha(o) {
  o.startsWith("fast-") || te.warn(Tt.hostBindingWithoutHost);
}
const yh = new Proxy(document.createElement("div"), {
  get(o, t) {
    ha(t);
    const e = Reflect.get(o, t);
    return Oi(e) ? e.bind(o) : e;
  },
  set(o, t, e) {
    return ha(t), Reflect.set(o, t, e);
  }
});
class $h {
  constructor(t, e, i) {
    this.fragment = t, this.directives = e, this.policy = i, this.proto = null, this.nodeIds = /* @__PURE__ */ new Set(), this.descriptors = {}, this.factories = [];
  }
  addFactory(t, e, i, r, s) {
    var n, a;
    this.nodeIds.has(i) || (this.nodeIds.add(i), this.addTargetDescriptor(e, i, r)), t.id = (n = t.id) !== null && n !== void 0 ? n : dn(), t.targetNodeId = i, t.targetTagName = s, t.policy = (a = t.policy) !== null && a !== void 0 ? a : this.policy, this.factories.push(t);
  }
  freeze() {
    return this.proto = Object.create(null, this.descriptors), this;
  }
  /**
   * Registers a lazy getter on the targets prototype that resolves a DOM node
   * by navigating from its parent's childNodes at the given index. Getters are
   * chained: accessing targets["r.0.2"] first resolves targets["r.0"] (which
   * resolves targets["r"]), then returns childNodes[2]. Results are cached so
   * each node is resolved at most once per view instance.
   */
  addTargetDescriptor(t, e, i) {
    const r = this.descriptors;
    if (e === "r" || // root
    e === "h" || // host
    r[e])
      return;
    if (!r[t]) {
      const n = t.lastIndexOf("."), a = t.substring(0, n), d = parseInt(t.substring(n + 1), 10);
      this.addTargetDescriptor(a, t, d);
    }
    let s = ca[e];
    if (!s) {
      const n = `_${e}`;
      ca[e] = s = {
        get() {
          var a;
          return (a = this[n]) !== null && a !== void 0 ? a : this[n] = this[t].childNodes[i];
        }
      };
    }
    r[e] = s;
  }
  /**
   * Creates a new HTMLView by cloning the compiled DocumentFragment and building
   * a targets object. The targets prototype contains lazy getters that resolve
   * each binding's target DOM node via childNodes traversal. Accessing every
   * registered nodeId eagerly triggers the getter chain so all nodes are resolved
   * before behaviors are bound.
   */
  createView(t) {
    const e = this.fragment.cloneNode(!0), i = Object.create(this.proto);
    i.r = e, i.h = t ?? yh;
    for (const r of this.nodeIds)
      Reflect.get(i, r);
    return new Rr(e, this.factories, i);
  }
}
function ll(o, t, e, i, r, s = !1) {
  const n = e.attributes, a = o.directives;
  for (let d = 0, c = n.length; d < c; ++d) {
    const l = n[d], h = l.value, y = Or.parse(h, a);
    let g = null;
    y === null ? s && (g = new Lo(Va(() => h, o.policy)), Ee.assignAspect(g, l.name)) : g = un.aggregate(y, o.policy), g !== null && (e.removeAttributeNode(l), d--, c--, o.addFactory(g, t, i, r, e.tagName));
  }
}
function kh(o, t, e, i, r) {
  const s = Or.parse(t.textContent, o.directives);
  if (s === null)
    return Ae.node = t.nextSibling, Ae.index = r + 1, Ae;
  let n, a = n = t;
  for (let d = 0, c = s.length; d < c; ++d) {
    const l = s[d];
    d !== 0 && (r++, i = al(e, r), n = a.parentNode.insertBefore(document.createTextNode(""), a.nextSibling)), Je(l) ? n.textContent = l : (n.textContent = " ", Ee.assignAspect(l), o.addFactory(l, e, i, r, null)), a = n;
  }
  return Ae.index = r + 1, Ae.node = a.nextSibling, Ae;
}
function dl(o, t, e) {
  let i = 0, r = t.firstChild;
  for (; r; ) {
    const s = wh(o, e, r, i);
    r = s.node, i = s.index;
  }
}
function wh(o, t, e, i) {
  const r = al(t, i);
  switch (e.nodeType) {
    case 1:
      ll(o, t, e, r, i), dl(o, e, r);
      break;
    case 3:
      return kh(o, e, t, r, i);
    case 8: {
      const s = Or.parse(e.data, o.directives);
      s !== null && o.addFactory(un.aggregate(s), t, r, i, null);
      break;
    }
  }
  return Ae.index = i + 1, Ae.node = e.nextSibling, Ae;
}
function Sh(o, t) {
  return o && o.nodeType === 8 && Or.parse(o.data, t) !== null;
}
const ua = "TEMPLATE", un = {
  /**
   * Compiles a template and associated directives into a compilation
   * result which can be used to create views.
   * @param html - The html string or template element to compile.
   * @param factories - The behavior factories referenced by the template.
   * @param policy - The security policy to compile the html with.
   * @remarks
   * The template that is provided for compilation is altered in-place
   * and cannot be compiled again. If the original template must be preserved,
   * it is recommended that you clone the original and pass the clone to this API.
   * @public
   */
  compile(o, t, e = Ro.policy) {
    let i;
    if (Je(o)) {
      i = document.createElement(ua), i.innerHTML = e.createHTML(o);
      const n = i.content.firstElementChild;
      n !== null && n.tagName === ua && (i = n);
    } else
      i = o;
    !i.content.firstChild && !i.content.lastChild && i.content.appendChild(document.createComment(""));
    const r = document.adoptNode(i.content), s = new $h(r, t, e);
    return ll(
      s,
      "",
      i,
      /* host */
      "h",
      0,
      !0
    ), // If the first node in a fragment is a marker, that means it's an unstable first node,
    // because something like a when, repeat, etc. could add nodes before the marker.
    // To mitigate this, we insert a stable first node. However, if we insert a node,
    // that will alter the result of the TreeWalker. So, we also need to offset the target index.
    (Sh(r.firstChild, t) || // Or if there is only one node and a directive, it means the template's content
    // is *only* the directive. In that case, HTMLView.dispose() misses any nodes inserted by
    // the directive. Inserting a new node ensures proper disposal of nodes added by the directive.
    r.childNodes.length === 1 && Object.keys(t).length > 0) && r.insertBefore(document.createComment(""), r.firstChild), dl(
      s,
      r,
      /* root */
      "r"
    ), Ae.node = null, s.freeze();
  },
  /**
   * Sets the default compilation strategy that will be used by the ViewTemplate whenever
   * it needs to compile a view preprocessed with the html template function.
   * @param strategy - The compilation strategy to use when compiling templates.
   */
  setDefaultStrategy(o) {
    this.compile = o;
  },
  /**
   * Aggregates an array of strings and directives into a single directive.
   * @param parts - A heterogeneous array of static strings interspersed with
   * directives.
   * @param policy - The security policy to use with the aggregated bindings.
   * @returns A single inline directive that aggregates the behavior of all the parts.
   */
  aggregate(o, t = Ro.policy) {
    if (o.length === 1)
      return o[0];
    let e, i = !1, r;
    const s = o.length, n = o.map((c) => Je(c) ? () => c : (e = c.sourceAspect || e, i = i || c.dataBinding.isVolatile, r = r || c.dataBinding.policy, c.dataBinding.evaluate)), a = (c, l) => {
      let h = "";
      for (let y = 0; y < s; ++y)
        h += n[y](c, l);
      return h;
    }, d = new Lo(Wa(a, r ?? t, i));
    return Ee.assignAspect(d, e), d;
  }
};
class cl extends cn {
  /**
   * Bind this behavior.
   * @param controller - The view controller that manages the lifecycle of this behavior.
   */
  bind(t) {
    t.source[this.options] = t.targets[this.targetNodeId];
  }
}
Ee.define(cl);
const J = (o) => new cl(o), _h = (
  /* eslint-disable-next-line no-control-regex, max-len */
  /([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/
), Ah = /* @__PURE__ */ Object.create(null);
class ko {
  /**
   * Creates an instance of InlineTemplateDirective.
   * @param template - The template to inline.
   */
  constructor(t, e = Ah) {
    this.html = t, this.factories = e;
  }
  /**
   * Creates HTML to be used within a template.
   * @param add - Can be used to add  behavior factories to a template.
   */
  createHTML(t) {
    const e = this.factories;
    for (const i in e)
      t(e[i]);
    return this.html;
  }
}
ko.empty = new ko("");
Ee.define(ko);
function Ch(o, t, e, i = Ee.getForInstance(o)) {
  if (i.aspected) {
    const r = _h.exec(t);
    r !== null && Ee.assignAspect(o, r[2]);
  }
  return o.createHTML(e);
}
class Dr {
  /**
   * Creates an instance of ViewTemplate.
   * @param html - The html representing what this template will instantiate, including placeholders for directives.
   * @param factories - The directives that will be connected to placeholders in the html.
   * @param policy - The security policy to use when compiling this template.
   */
  constructor(t, e = {}, i) {
    this.policy = i, this.result = null, this.html = t, this.factories = e;
  }
  /**
   * @internal
   */
  compile() {
    return this.result === null && (this.result = un.compile(this.html, this.factories, this.policy)), this.result;
  }
  /**
   * Returns a directive that can inline the template.
   */
  inline() {
    return new ko(Je(this.html) ? this.html : this.html.innerHTML, this.factories);
  }
  /**
   * Sets the DOMPolicy for this template.
   * @param policy - The policy to associated with this template.
   * @returns The modified template instance.
   * @remarks
   * The DOMPolicy can only be set once for a template and cannot be
   * set after the template is compiled.
   */
  withPolicy(t) {
    if (this.result)
      throw te.error(Tt.cannotSetTemplatePolicyAfterCompilation);
    if (this.policy)
      throw te.error(Tt.onlySetTemplatePolicyOnce);
    return this.policy = t, this;
  }
  /**
   * Creates an HTMLView from this template, binds it to the source, and then appends it to the host.
   * @param source - The data source to bind the template to.
   * @param host - The Element where the template will be rendered.
   * @param hostBindingTarget - An HTML element to target the host bindings at if different from the
   * host that the template is being attached to.
   */
  render(t, e, i) {
    const r = this.create(i);
    return r.bind(t), r.appendTo(e), r;
  }
  /**
   * Creates an HTMLView instance based on this template definition.
   * @param hostBindingTarget - The element that host behaviors will be bound to.
   */
  create(t) {
    return this.compile().createView(t);
  }
  /**
   * Processes the tagged template literal's static strings and interpolated values and
   * creates a ViewTemplate.
   *
   * For each interpolated value:
   * 1. Functions (binding expressions, e.g., `x => x.name`) → wrapped in a one-way HTMLBindingDirective
   * 2. Binding instances → wrapped in an HTMLBindingDirective
   * 3. HTMLDirective instances → used as-is
   * 4. Static values (strings, numbers) → wrapped in a one-time HTMLBindingDirective
   *
   * Each directive's createHTML() is called with an `add` callback that registers
   * the factory in the factories record under a unique ID and returns that ID.
   * The directive inserts a placeholder marker (e.g., `fast-abc123{0}fast-abc123`) into
   * the HTML string so the compiler can later find and associate it with the factory.
   *
   * Aspect detection happens here too: the `lastAttributeNameRegex` checks whether
   * the placeholder appears inside an attribute value, and if so, assignAspect()
   * sets the correct DOMAspect (attribute, property, event, etc.) based on the
   * attribute name prefix.
   *
   * @param strings - The static strings to create the template with.
   * @param values - The dynamic values to create the template with.
   * @param policy - The DOMPolicy to associated with the template.
   * @returns A ViewTemplate.
   * @remarks
   * This API should not be used directly under normal circumstances because constructing
   * a template in this way, if not done properly, can open up the application to XSS
   * attacks. When using this API, provide a strong DOMPolicy that can properly sanitize
   * and also be sure to manually sanitize all static strings particularly if they can
   * come from user input.
   */
  static create(t, e, i) {
    let r = "";
    const s = /* @__PURE__ */ Object.create(null), n = (a) => {
      var d;
      const c = (d = a.id) !== null && d !== void 0 ? d : a.id = dn();
      return s[c] = a, c;
    };
    for (let a = 0, d = t.length - 1; a < d; ++a) {
      const c = t[a];
      let l = e[a], h;
      if (r += c, Oi(l))
        l = new Lo(Wa(l));
      else if (l instanceof sn)
        l = new Lo(l);
      else if (!(h = Ee.getForInstance(l))) {
        const y = l;
        l = new Lo(Va(() => y));
      }
      r += Ch(l, c, n, h);
    }
    return new Dr(r + t[t.length - 1], s, i);
  }
}
Co(Dr);
const C = ((o, ...t) => {
  if (Array.isArray(o) && Array.isArray(o.raw))
    return Dr.create(o, t);
  throw te.error(Tt.directCallToHTMLTagNotAllowed);
});
C.partial = (o) => new ko(o);
const pa = "slotchange";
class hl extends Yc {
  /**
   * Begins observation of the nodes.
   * @param target - The target to observe.
   */
  observe(t) {
    t.addEventListener(pa, this);
  }
  /**
   * Disconnects observation of the nodes.
   * @param target - The target to unobserve.
   */
  disconnect(t) {
    t.removeEventListener(pa, this);
  }
  /**
   * Retrieves the raw nodes that should be assigned to the source property.
   * @param target - The target to get the node to.
   */
  getNodes(t) {
    return t.assignedNodes(this.options);
  }
  /** @internal */
  handleEvent(t) {
    const e = t.currentTarget;
    this.updateTarget(this.getSource(e), this.computeNodes(e));
  }
}
Ee.define(hl);
function xt(o) {
  return Je(o) && (o = { property: o }), new hl(o);
}
const zh = ":host([hidden]){display:none}";
function F(o) {
  return `${zh}:host{display:${o}}`;
}
const Q = "var(--colorNeutralForeground1)", ul = "var(--colorNeutralForeground1Hover)", Bh = "var(--colorNeutralForeground1Pressed)", be = "var(--colorNeutralForeground2)", Uo = "var(--colorNeutralForeground2Hover)", Go = "var(--colorNeutralForeground2Pressed)", ur = "var(--colorNeutralForeground2Selected)", wr = "var(--colorNeutralForeground2BrandHover)", Sr = "var(--colorNeutralForeground2BrandPressed)", Eh = "var(--colorNeutralForeground2BrandSelected)", yt = "var(--colorNeutralForeground3)", Nh = "var(--colorNeutralForeground3Hover)", Mh = "var(--colorNeutralForeground3Pressed)", Ih = "var(--colorNeutralForeground3Selected)", pn = "var(--colorNeutralForeground4)", et = "var(--colorNeutralForegroundDisabled)", Ph = "var(--colorBrandForegroundLink)", Th = "var(--colorBrandForegroundLinkHover)", Lh = "var(--colorBrandForegroundLinkPressed)", Fh = "var(--colorNeutralForeground2Link)", Hh = "var(--colorNeutralForeground2LinkHover)", Oh = "var(--colorNeutralForeground2LinkPressed)", Rh = "var(--colorCompoundBrandForeground1Hover)", Dh = "var(--colorCompoundBrandForeground1Pressed)", De = "var(--colorNeutralForegroundOnBrand)", zo = "var(--colorNeutralForegroundInverted)", Vh = "var(--colorNeutralForegroundInvertedHover)", jh = "var(--colorNeutralForegroundInvertedPressed)", pl = "var(--colorNeutralForegroundStaticInverted)", Vr = "var(--colorBrandForeground1)", Wh = "var(--colorBrandForeground2)", qh = "var(--colorNeutralForeground1Static)", G = "var(--colorNeutralBackground1)", jr = "var(--colorNeutralBackground1Hover)", fn = "var(--colorNeutralBackground1Pressed)", fl = "var(--colorNeutralBackground1Selected)", Ni = "var(--colorNeutralBackground3)", Xh = "var(--colorNeutralBackground4)", Uh = "var(--colorNeutralBackground5)", wi = "var(--colorNeutralBackground6)", gl = "var(--colorNeutralBackgroundInverted)", ml = "var(--colorSubtleBackground)", Wr = "var(--colorSubtleBackgroundHover)", Mi = "var(--colorSubtleBackgroundPressed)", bl = "var(--colorSubtleBackgroundSelected)", Gh = "var(--colorSubtleBackgroundLightAlphaHover)", Yh = "var(--colorSubtleBackgroundLightAlphaPressed)", Kh = "var(--colorSubtleBackgroundLightAlphaSelected)", qt = "var(--colorTransparentBackground)", _r = "var(--colorTransparentBackgroundHover)", Ar = "var(--colorTransparentBackgroundPressed)", vl = "var(--colorTransparentBackgroundSelected)", to = "var(--colorNeutralBackgroundDisabled)", Vs = "var(--colorBackgroundOverlay)", xl = "var(--colorBrandBackground)", yl = "var(--colorBrandBackgroundHover)", $l = "var(--colorBrandBackgroundPressed)", Zh = "var(--colorBrandBackgroundSelected)", wo = "var(--colorCompoundBrandBackground)", Do = "var(--colorCompoundBrandBackgroundHover)", Vo = "var(--colorCompoundBrandBackgroundPressed)", fa = "var(--colorBrandBackgroundStatic)", kl = "var(--colorBrandBackground2)", Ne = "var(--colorNeutralStrokeAccessible)", So = "var(--colorNeutralStrokeAccessibleHover)", _o = "var(--colorNeutralStrokeAccessiblePressed)", Me = "var(--colorNeutralStroke1)", Ao = "var(--colorNeutralStroke1Hover)", Ri = "var(--colorNeutralStroke1Pressed)", Ii = "var(--colorNeutralStroke2)", Jh = "var(--colorNeutralStroke3)", Qh = "var(--colorNeutralStrokeOnBrand2)", wl = "var(--colorBrandStroke1)", Sl = "var(--colorBrandStroke2)", Ce = "var(--colorCompoundBrandStroke)", tu = "var(--colorCompoundBrandStrokeHover)", _l = "var(--colorCompoundBrandStrokePressed)", ee = "var(--colorNeutralStrokeDisabled)", bt = "var(--colorTransparentStroke)", Cr = "var(--colorTransparentStrokeInteractive)", qr = "var(--colorStrokeFocus1)", Ft = "var(--colorStrokeFocus2)", eu = "var(--colorNeutralShadowAmbient)", ou = "var(--colorNeutralShadowKey)", Al = "var(--colorPaletteRedBackground1)", iu = "var(--colorPaletteRedBackground2)", Cl = "var(--colorPaletteRedBackground3)", zl = "var(--colorPaletteRedBorder1)", js = "var(--colorPaletteRedBorder2)", gn = "var(--colorPaletteRedForeground1)", ru = "var(--colorPaletteRedForeground2)", Bl = "var(--colorPaletteRedForeground3)", El = "var(--colorPaletteGreenBackground1)", Nl = "var(--colorPaletteGreenBackground3)", su = "var(--colorPaletteGreenBorder1)", nu = "var(--colorPaletteGreenBorder2)", au = "var(--colorPaletteGreenForeground1)", lu = "var(--colorPaletteGreenForeground2)", du = "var(--colorPaletteGreenForeground3)", Ml = "var(--colorPaletteDarkOrangeBackground1)", Il = "var(--colorPaletteDarkOrangeBackground3)", Pl = "var(--colorPaletteDarkOrangeBorder1)", cu = "var(--colorPaletteDarkOrangeForeground1)", Tl = "var(--colorPaletteDarkOrangeForeground3)", hu = "var(--colorPaletteYellowBackground1)", uu = "var(--colorPaletteYellowBackground3)", pu = "var(--colorPaletteYellowBorder1)", mn = "var(--colorPaletteYellowForeground2)", Ll = "var(--colorPaletteMarigoldBackground2)", fu = "var(--colorPaletteMarigoldBorderActive)", gu = "var(--colorPaletteMarigoldForeground2)", mu = "var(--colorPaletteAnchorBackground2)", bu = "var(--colorPaletteAnchorForeground2)", vu = "var(--colorPaletteBeigeBackground2)", xu = "var(--colorPaletteBeigeForeground2)", yu = "var(--colorPaletteBlueBackground2)", $u = "var(--colorPaletteBlueForeground2)", ku = "var(--colorPaletteBrassBackground2)", wu = "var(--colorPaletteBrassForeground2)", Su = "var(--colorPaletteBrownBackground2)", _u = "var(--colorPaletteBrownForeground2)", Au = "var(--colorPaletteCornflowerBackground2)", Cu = "var(--colorPaletteCornflowerForeground2)", zu = "var(--colorPaletteCranberryBackground2)", Bu = "var(--colorPaletteCranberryForeground2)", Eu = "var(--colorPaletteDarkGreenBackground2)", Nu = "var(--colorPaletteDarkGreenForeground2)", Mu = "var(--colorPaletteDarkRedBackground2)", Iu = "var(--colorPaletteDarkRedForeground2)", Pu = "var(--colorPaletteForestBackground2)", Tu = "var(--colorPaletteForestForeground2)", Lu = "var(--colorPaletteGoldBackground2)", Fu = "var(--colorPaletteGoldForeground2)", Hu = "var(--colorPaletteGrapeBackground2)", Ou = "var(--colorPaletteGrapeForeground2)", Ru = "var(--colorPaletteLavenderBackground2)", Du = "var(--colorPaletteLavenderForeground2)", Vu = "var(--colorPaletteLightTealBackground2)", ju = "var(--colorPaletteLightTealForeground2)", Wu = "var(--colorPaletteLilacBackground2)", qu = "var(--colorPaletteLilacForeground2)", Xu = "var(--colorPaletteMagentaBackground2)", Uu = "var(--colorPaletteMagentaForeground2)", Gu = "var(--colorPaletteMinkBackground2)", Yu = "var(--colorPaletteMinkForeground2)", Ku = "var(--colorPaletteNavyBackground2)", Zu = "var(--colorPaletteNavyForeground2)", Ju = "var(--colorPalettePeachBackground2)", Qu = "var(--colorPalettePeachForeground2)", tp = "var(--colorPalettePinkBackground2)", ep = "var(--colorPalettePinkForeground2)", op = "var(--colorPalettePlatinumBackground2)", ip = "var(--colorPalettePlatinumForeground2)", rp = "var(--colorPalettePlumBackground2)", sp = "var(--colorPalettePlumForeground2)", np = "var(--colorPalettePumpkinBackground2)", ap = "var(--colorPalettePumpkinForeground2)", lp = "var(--colorPalettePurpleBackground2)", dp = "var(--colorPalettePurpleForeground2)", cp = "var(--colorPaletteRoyalBlueBackground2)", hp = "var(--colorPaletteRoyalBlueForeground2)", up = "var(--colorPaletteSeafoamBackground2)", pp = "var(--colorPaletteSeafoamForeground2)", fp = "var(--colorPaletteSteelBackground2)", gp = "var(--colorPaletteSteelForeground2)", mp = "var(--colorPaletteTealBackground2)", bp = "var(--colorPaletteTealForeground2)", Xr = "var(--borderRadiusNone)", ve = "var(--borderRadiusSmall)", D = "var(--borderRadiusMedium)", Fl = "var(--borderRadiusLarge)", Hl = "var(--borderRadiusXLarge)", Ut = "var(--borderRadiusCircular)", I = "var(--fontFamilyBase)", vp = "var(--fontFamilyMonospace)", xp = "var(--fontFamilyNumeric)", Di = "var(--fontSizeBase100)", ct = "var(--fontSizeBase200)", it = "var(--fontSizeBase300)", Gt = "var(--fontSizeBase400)", Yo = "var(--fontSizeBase500)", Ur = "var(--fontSizeBase600)", Ol = "var(--fontSizeHero700)", Rl = "var(--fontSizeHero800)", Dl = "var(--fontSizeHero900)", Vl = "var(--fontSizeHero1000)", ot = "var(--fontWeightRegular)", yp = "var(--fontWeightMedium)", gt = "var(--fontWeightSemibold)", Gr = "var(--fontWeightBold)", Yr = "var(--lineHeightBase100)", vt = "var(--lineHeightBase200)", ht = "var(--lineHeightBase300)", re = "var(--lineHeightBase400)", Kr = "var(--lineHeightBase500)", jl = "var(--lineHeightBase600)", Wl = "var(--lineHeightHero700)", ql = "var(--lineHeightHero800)", Xl = "var(--lineHeightHero900)", Ul = "var(--lineHeightHero1000)", bn = "var(--shadow2)", Zr = "var(--shadow4)", $p = "var(--shadow8)", vn = "var(--shadow16)", kp = "var(--shadow28)", Gl = "var(--shadow64)", U = "var(--strokeWidthThin)", Xt = "var(--strokeWidthThick)", de = "var(--strokeWidthThicker)", Ws = "var(--strokeWidthThickest)", dt = "var(--spacingHorizontalXXS)", Et = "var(--spacingHorizontalXS)", oe = "var(--spacingHorizontalSNudge)", me = "var(--spacingHorizontalS)", ge = "var(--spacingHorizontalMNudge)", St = "var(--spacingHorizontalM)", wp = "var(--spacingHorizontalL)", Sp = "var(--spacingHorizontalXL)", zr = "var(--spacingHorizontalXXL)", Ss = "var(--spacingVerticalNone)", Br = "var(--spacingVerticalXXS)", jo = "var(--spacingVerticalXS)", Pi = "var(--spacingVerticalSNudge)", Pt = "var(--spacingVerticalS)", pr = "var(--spacingVerticalMNudge)", _p = "var(--spacingVerticalM)", xn = "var(--spacingVerticalL)", fo = "var(--spacingVerticalXXL)", Ap = "var(--spacingVerticalXXXL)", yn = "var(--durationUltraFast)", Er = "var(--durationFaster)", Jr = "var(--durationNormal)", qs = "var(--durationGentle)", Cp = "var(--durationSlow)", ga = "var(--durationSlower)", ir = "var(--durationUltraSlow)", Wo = "var(--curveAccelerateMid)", zp = "var(--curveDecelerateMax)", qo = "var(--curveDecelerateMid)", Bp = "var(--curveDecelerateMin)", Yl = "var(--curveEasyEaseMax)", $n = "var(--curveEasyEase)", kn = "var(--curveLinear)", Ep = S`${F("block")} :host{max-width:fit-content;contain:content;color:${Q}}.heading{height:44px;display:grid;position:relative;padding-inline:${St} ${ge};border-radius:${D};font-family:${I};font-size:${it};font-weight:${ot};line-height:${ht};grid-template-columns:auto auto 1fr auto}.button{appearance:none;background:${qt};border:none;box-sizing:border-box;color:inherit;cursor:pointer;font:inherit;grid-column:auto/span 2;grid-row:1;height:44px;outline:none;padding:0;text-align:start}.button::before{content:'';position:absolute;inset:0px;cursor:pointer;border-radius:${ve}}:where(.default-marker-collapsed,.default-marker-expanded),::slotted(:is([slot='marker-collapsed'],[slot='marker-expanded'])){display:flex;align-items:center;justify-content:center;pointer-events:none;position:relative;height:100%;padding-inline-end:${me};grid-column:1/span 1;grid-row:1}.content{margin:0 ${St}}::slotted([slot='start']){display:flex;justify-content:center;align-items:center;padding-right:${me};grid-column:2/span 1;grid-row:1}button:focus-visible::after{content:'';position:absolute;inset:0px;cursor:pointer;border-radius:${ve};outline:none;border:2px solid ${qr};box-shadow:inset 0 0 0 1px ${Ft}}:host([disabled]) .button{color:${et}}:host([disabled]) svg{filter:invert(89%) sepia(0%) saturate(569%) hue-rotate(155deg) brightness(88%) contrast(87%)}:host([expanded]) .content{display:block}:host([expanded]) .default-marker-collapsed,:host([expanded]) ::slotted([slot='marker-collapsed']),:host(:not([expanded])) :is(.default-marker-expanded,.content),:host(:not([expanded])) ::slotted([slot='marker-expanded']){display:none}:host([expanded]) ::slotted([slot='marker-expanded']),:host(:not([expanded])) ::slotted([slot='marker-collapsed']){display:flex}.heading{font-size:${it};line-height:${ht}}:host([size='small']) .heading{font-size:${ct};line-height:${vt}}:host([size='large']) .heading{font-size:${Gt};line-height:${re}}:host([size='extra-large']) .heading{font-size:${Yo};line-height:${Kr}}:host([marker-position='end']) ::slotted([slot='start']){grid-column:1/span 1;color:currentColor}:host([marker-position='end']) :is(.default-marker-collapsed,.default-marker-expanded){grid-column:3;padding-inline-start:${me};padding-inline-end:0}:host([marker-position='end']) .button{grid-column:2}:host([block]){max-width:100%}:host([marker-position='end']) .heading{grid-template-columns:auto 1fr auto;padding-inline:${St}}:host([marker-position='end']:has([slot='start'])) .heading{padding-inline:${ge} ${St}}`;
function Yt(o) {
  return o ? typeof o == "string" ? new ko(o) : "inline" in o ? o.inline() : o : ko.empty;
}
class eo {
}
function oo(o) {
  return C`<slot name=end ${J("end")}>${Yt(o.end)}</slot>`.inline();
}
function Pe(o) {
  return C`<slot name=start ${J("start")}>${Yt(o.start)}</slot>`.inline();
}
const Np = C.partial('<svg width=20 height=20 viewBox="0 0 20 20" fill=none xmlns=http://www.w3.org/2000/svg class=default-marker-collapsed aria-hidden=true><path d="M7.73271 4.20694C8.03263 3.92125 8.50737 3.93279 8.79306 4.23271L13.7944 9.48318C14.0703 9.77285 14.0703 10.2281 13.7944 10.5178L8.79306 15.7682C8.50737 16.0681 8.03263 16.0797 7.73271 15.794C7.43279 15.5083 7.42125 15.0336 7.70694 14.7336L12.2155 10.0005L7.70694 5.26729C7.42125 4.96737 7.43279 4.49264 7.73271 4.20694Z" fill=currentColor /></svg>'), Mp = C.partial('<svg width=20 height=20 viewBox="0 0 20 20" fill=none xmlns=http://www.w3.org/2000/svg class=default-marker-expanded aria-hidden=true><path d="M15.794 7.73271C16.0797 8.03263 16.0681 8.50737 15.7682 8.79306L10.5178 13.7944C10.2281 14.0703 9.77285 14.0703 9.48318 13.7944L4.23271 8.79306C3.93279 8.50737 3.92125 8.03263 4.20694 7.73271C4.49264 7.43279 4.96737 7.42125 5.26729 7.70694L10.0005 12.2155L14.7336 7.70694C15.0336 7.42125 15.5083 7.43279 15.794 7.73271Z" fill=currentColor /></svg>');
function Ip(o = {}) {
  return C`<div class=heading part=heading role=heading aria-level=${(t) => t.headinglevel}><button class=button part=button id=control aria-controls=panel aria-expanded=${(t) => t.expanded} ?disabled=${(t) => t.disabled} ${J("expandbutton")}><slot name=heading></slot></button> ${Pe(o)}<slot name=marker-expanded>${Yt(o.expandedIcon)}</slot><slot name=marker-collapsed>${Yt(o.collapsedIcon)}</slot></div><div class=content part=content id=panel role=region aria-labelledby=control><slot></slot></div>`;
}
const Pp = Ip({
  collapsedIcon: Np,
  expandedIcon: Mp
}), Tp = {
  name: xc,
  registry: b.registry,
  styles: Ep,
  template: Pp
};
function io(o, ...t) {
  const e = vr.locate(o);
  t.forEach((i) => {
    Object.getOwnPropertyNames(i.prototype).forEach((s) => {
      s !== "constructor" && Object.defineProperty(
        o.prototype,
        s,
        /* eslint-disable-next-line @typescript-eslint/no-non-null-assertion */
        Object.getOwnPropertyDescriptor(i.prototype, s)
      );
    }), vr.locate(i).forEach((s) => e.push(s));
  });
}
var Lp = Object.defineProperty, Qr = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Lp(t, e, r), r;
};
class Vi extends T {
  constructor() {
    super(...arguments), this.elementInternals = this.attachInternals(), this.headinglevel = 2, this.expanded = !1, this.disabled = !1;
  }
}
Qr([
  p({
    attribute: "heading-level",
    mode: "fromView",
    converter: Nt
  })
], Vi.prototype, "headinglevel");
Qr([
  p({ mode: "boolean" })
], Vi.prototype, "expanded");
Qr([
  p({ mode: "boolean" })
], Vi.prototype, "disabled");
Qr([
  A
], Vi.prototype, "expandbutton");
class Kl extends Vi {
}
io(Kl, eo);
Kl.define(Tp);
const _s = {
  single: "single",
  multi: "multi"
}, Fp = `${b.prefix}-accordion`, Hp = S`${F("flex")} :host{flex-direction:column;width:100%;contain:content}`;
function Op() {
  return C`<template><slot ${xt({ property: "slottedAccordionItems", filter: Bi() })}></slot></template>`;
}
const Rp = Op(), Dp = {
  name: Fp,
  registry: b.registry,
  styles: Hp,
  template: Rp
};
function ma(o, t) {
  if ("requestIdleCallback" in globalThis)
    return globalThis.requestIdleCallback(o, t);
  const e = Date.now();
  return setTimeout(() => {
    o({
      didTimeout: t?.timeout ? Date.now() - e >= t.timeout : !1,
      timeRemaining: () => 0
    });
  }, t?.timeout ?? 1);
}
function Ti(o, t, e) {
  const i = e?.shallow ?? !1, r = e?.timeout ?? 50, s = e?.idleCallback ?? !1, n = `${i ? ":scope > " : ""}:not(:defined)`, a = (d) => {
    if (o.querySelector(n) === null || d && d.timeRemaining() <= 0) {
      s ? ma(t, { timeout: r }) : t();
      return;
    }
    ma(a, { timeout: r });
  };
  a();
}
var Vp = Object.defineProperty, Zl = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Vp(t, e, r), r;
};
class wn extends T {
  constructor() {
    super(...arguments), this._isAdjusting = !1, this.activeItemIndex = 0, this.setItems = () => {
      Ti(this, () => {
        if (!this.slottedAccordionItems?.length)
          return;
        const t = Array.from(this.children);
        if (this.removeItemListeners(t), t.forEach((e) => z.getNotifier(e).subscribe(this, "disabled")), this.accordionItems = t.filter((e) => !e.hasAttribute("disabled")), this.accordionItems.forEach((e, i) => {
          e.addEventListener("click", this.expandedChangedHandler), z.getNotifier(e).subscribe(this, "expanded");
        }), this.isSingleExpandMode()) {
          const e = this.findExpandedItem();
          this.setSingleExpandMode(e);
        }
      });
    }, this.removeItemListeners = (t) => {
      t.forEach((e, i) => {
        z.getNotifier(e).unsubscribe(this, "disabled"), z.getNotifier(e).unsubscribe(this, "expanded"), e.removeEventListener("click", this.expandedChangedHandler);
      });
    }, this.expandedChangedHandler = (t) => {
      const e = t.target;
      gs(e) && (this.isSingleExpandMode() ? this.setSingleExpandMode(e) : (e.expanded = !e.expanded, this.activeItemIndex = this.accordionItems.indexOf(e)), this.$emit("change"));
    };
  }
  expandmodeChanged(t, e) {
    if (!this.$fastController.isConnected)
      return;
    const i = this.findExpandedItem();
    if (i) {
      if (e === _s.single) {
        this.setSingleExpandMode(i);
        return;
      }
      i?.expandbutton?.removeAttribute("aria-disabled");
    }
  }
  /**
   * @internal
   */
  slottedAccordionItemsChanged(t, e) {
    this.setItems();
  }
  /**
   * Watch for changes to the slotted accordion items `disabled` and `expanded` attributes
   * @internal
   */
  handleChange(t, e) {
    e === "disabled" ? this.setItems() : e === "expanded" && t.expanded && this.isSingleExpandMode() && !this._isAdjusting && (this._isAdjusting = !0, this.setSingleExpandMode(t), this._isAdjusting = !1);
  }
  /**
   * Find the first expanded item in the accordion
   */
  findExpandedItem() {
    return !this.accordionItems || this.accordionItems?.length === 0 ? null : this.accordionItems.find((t) => gs(t) && t.expanded) ?? this.accordionItems[0];
  }
  /**
   * Checks if the accordion is in single expand mode
   * @returns true if the accordion is in single expand mode.
   */
  isSingleExpandMode() {
    return this.expandmode === _s.single;
  }
  /**
   * Controls the behavior of the accordion in single expand mode
   * @param expandedItem - The item to expand in single expand mode
   */
  setSingleExpandMode(t) {
    if (this.accordionItems.length === 0)
      return;
    const e = Array.from(this.accordionItems);
    this.activeItemIndex = e.indexOf(t), e.forEach((i, r) => {
      gs(i) && (this.activeItemIndex === r ? (i.expanded = !0, i.expandbutton?.setAttribute("aria-disabled", "true")) : (i.expanded = !1, i.hasAttribute("disabled") || i.expandbutton?.removeAttribute("aria-disabled")));
    });
  }
  connectedCallback() {
    super.connectedCallback(), this.expandmode = this.expandmode || _s.multi, this.setItems();
  }
}
Zl([
  p({ attribute: "expand-mode" })
], wn.prototype, "expandmode");
Zl([
  A
], wn.prototype, "slottedAccordionItems");
wn.define(Dp);
const rr = {
  submit: "submit",
  reset: "reset"
}, jp = `${b.prefix}-button`, Wp = {
  download: "download",
  href: "href",
  hreflang: "hreflang",
  ping: "ping",
  referrerpolicy: "referrerpolicy",
  rel: "rel",
  target: "target",
  type: "type"
}, qp = `${b.prefix}-anchor-button`, Jl = S`${F("inline-flex")} :host{--icon-spacing:${oe};position:relative;contain:layout style;vertical-align:middle;align-items:center;box-sizing:border-box;justify-content:center;text-align:center;text-decoration-line:none;margin:0;min-height:32px;outline-style:none;background-color:${G};color:${Q};border:${U} solid ${Me};padding:0 ${St};min-width:96px;border-radius:${D};font-size:${it};font-family:${I};font-weight:${gt};line-height:${ht};transition-duration:${Er};transition-property:background,border,color;transition-timing-function:${$n};cursor:pointer;user-select:none}.content{display:inherit}:host(:hover){background-color:${jr};color:${ul};border-color:${Ao}}:host(:hover:active){background-color:${fn};border-color:${Ri};color:${Bh};outline-style:none}:host(:focus-visible){border-color:${bt};outline:${Xt} solid ${bt};box-shadow:${Zr},0 0 0 2px ${Ft}}@media screen and (prefers-reduced-motion:reduce){:host{transition-duration:0.01ms}}::slotted(svg){font-size:20px;height:20px;width:20px;fill:currentColor}::slotted([slot='start']){margin-inline-end:var(--icon-spacing)}::slotted([slot='end']),[slot='end']{flex-shrink:0;margin-inline-start:var(--icon-spacing)}:host([icon-only]){min-width:32px;max-width:32px}:host([size='small']){--icon-spacing:${Et};min-height:24px;min-width:64px;padding:0 ${me};border-radius:${ve};font-size:${ct};line-height:${vt};font-weight:${ot}}:host([size='small'][icon-only]){min-width:24px;max-width:24px}:host([size='large']){min-height:40px;border-radius:${Fl};padding:0 ${wp};font-size:${Gt};line-height:${re}}:host([size='large'][icon-only]){min-width:40px;max-width:40px}:host([size='large']) ::slotted(svg){font-size:24px;height:24px;width:24px}:host(:is([shape='circular'],[shape='circular']:focus-visible)){border-radius:${Ut}}:host(:is([shape='square'],[shape='square']:focus-visible)){border-radius:${Xr}}:host([appearance='primary']){background-color:${xl};color:${De};border-color:transparent}:host([appearance='primary']:hover){background-color:${yl}}:host([appearance='primary']:is(:hover,:hover:active):not(:focus-visible)){border-color:transparent}:host([appearance='primary']:is(:hover,:hover:active)){color:${De}}:host([appearance='primary']:hover:active){background-color:${$l}}:host([appearance='primary']:focus-visible){border-color:${De};box-shadow:${bn},0 0 0 2px ${Ft}}:host([appearance='outline']){background-color:${qt}}:host([appearance='outline']:hover){background-color:${_r}}:host([appearance='outline']:hover:active){background-color:${Ar}}:host([appearance='subtle']){background-color:${ml};color:${be};border-color:transparent}:host([appearance='subtle']:hover){background-color:${Wr};color:${Uo};border-color:transparent}:host([appearance='subtle']:hover:active){background-color:${Mi};color:${Go};border-color:transparent}:host([appearance='subtle']:hover) ::slotted(svg){fill:${wr}}:host([appearance='subtle']:hover:active) ::slotted(svg){fill:${Sr}}:host([appearance='transparent']){background-color:${qt};color:${be}}:host([appearance='transparent']:hover){background-color:${_r};color:${wr}}:host([appearance='transparent']:hover:active){background-color:${Ar};color:${Sr}}:host(:is([appearance='transparent'],[appearance='transparent']:is(:hover,:active))){border-color:transparent}`, ts = S`${Jl} :host(:is(:disabled,[disabled],[disabled-focusable],[appearance]:disabled,[appearance][disabled],[appearance][disabled-focusable])),:host(:is(:disabled,[disabled],[disabled-focusable],[appearance]:disabled,[appearance][disabled],[appearance][disabled-focusable]):hover),:host(:is(:disabled,[disabled],[disabled-focusable],[appearance]:disabled,[appearance][disabled],[appearance][disabled-focusable]):hover:active){background-color:${to};border-color:${ee};color:${et};cursor:not-allowed}:host([appearance='primary']:is(:disabled,[disabled],[disabled-focusable])),:host([appearance='primary']:is(:disabled,[disabled],[disabled-focusable]):is(:hover,:hover:active)){border-color:transparent}:host([appearance='outline']:is(:disabled,[disabled],[disabled-focusable])),:host([appearance='outline']:is(:disabled,[disabled],[disabled-focusable]):is(:hover,:hover:active)){background-color:${qt}}:host([appearance='subtle']:is(:disabled,[disabled],[disabled-focusable])),:host([appearance='subtle']:is(:disabled,[disabled],[disabled-focusable]):is(:hover,:hover:active)){background-color:${qt};border-color:transparent}:host([appearance='transparent']:is(:disabled,[disabled],[disabled-focusable])),:host([appearance='transparent']:is(:disabled,[disabled],[disabled-focusable]):is(:hover,:hover:active)){border-color:transparent;background-color:${qt}}@media (forced-colors:active){:host{background-color:ButtonFace;color:ButtonText}:host(:is(:hover,:focus-visible)){border-color:Highlight !important}:host([appearance='primary']:not(:is(:hover,:focus-visible))){background-color:Highlight;color:HighlightText;forced-color-adjust:none}:host( :is( :disabled,[disabled],[disabled-focusable],[appearance]:disabled,[appearance][disabled],[appearance][disabled-focusable] ) ){background-color:ButtonFace;color:GrayText;border-color:ButtonText}}`, Xp = S`${Jl} ::slotted(a){position:absolute;inset:0}@media (forced-colors:active){:host{border-color:LinkText;color:LinkText}}`;
function Up(o = {}) {
  return C`<template @click=${(t, e) => t.clickHandler(e.event)} @keydown=${(t, e) => t.keydownHandler(e.event)}>${Pe(o)} <span class=content part=content><slot></slot></span>${oo(o)}</template>`;
}
const Gp = Up(), Yp = {
  name: qp,
  registry: b.registry,
  styles: Xp,
  template: Gp
};
var Kp = Object.defineProperty, ro = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Kp(t, e, r), r;
};
class Te extends T {
  constructor() {
    super(), this.isMac = navigator.userAgent.includes("Mac"), this.elementInternals = this.attachInternals(), this.internalProxyAnchor = this.createProxyElement(), this.elementInternals.role = "link";
  }
  connectedCallback() {
    super.connectedCallback(), this.tabIndex = Number(this.getAttribute("tabindex") ?? 0) < 0 ? -1 : 0, z.getNotifier(this).subscribe(this), Object.keys(this.$fastController.definition.attributeLookup).forEach((t) => {
      this.handleChange(this, t);
    }), this.append(this.internalProxyAnchor);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), z.getNotifier(this).unsubscribe(this);
  }
  /**
   * Handles changes to observable properties
   * @internal
   * @param source - the source of the change
   * @param propertyName - the property name being changed
   */
  handleChange(t, e) {
    if (e in Wp) {
      const i = this.$fastController.definition.attributeLookup[e]?.attribute;
      i && this.handleProxyAttributeChange(i, this[e]);
    }
  }
  /**
   * Handles the anchor click event.
   *
   * @param e - The event object
   * @internal
   */
  clickHandler(t) {
    if (t.composedPath()[0] === this.internalProxyAnchor)
      return t.stopImmediatePropagation(), !0;
    if (this.href) {
      const e = t.ctrlKey || t.metaKey;
      this.handleNavigation(e);
    }
    return !0;
  }
  /**
   * Handles keydown events for the anchor.
   *
   * @param e - the keyboard event
   * @returns - the return value of the click handler
   * @public
   */
  keydownHandler(t) {
    if (this.href && t.key === "Enter") {
      const e = this.isMac && t.metaKey || t.ctrlKey;
      this.handleNavigation(e);
      return;
    }
    return !0;
  }
  /**
   * Handles navigation based on input
   * If a modified activation requests a new tab, opens the href in a new window.
   * @internal
   */
  handleNavigation(t) {
    t ? window.open(this.href, "_blank") : this.internalProxyAnchor.click();
  }
  /**
   * A method for updating proxy attributes when attributes have changed
   * @internal
   * @param attribute - an attribute to set/remove
   * @param value - the value of the attribute
   */
  handleProxyAttributeChange(t, e) {
    e ? this.internalProxyAnchor.setAttribute(t, e) : this.internalProxyAnchor.removeAttribute(t);
  }
  createProxyElement() {
    const t = this.internalProxyAnchor ?? document.createElement("a");
    return t.inert = !0, t;
  }
}
ro([
  p
], Te.prototype, "download");
ro([
  p
], Te.prototype, "href");
ro([
  p
], Te.prototype, "hreflang");
ro([
  p
], Te.prototype, "ping");
ro([
  p
], Te.prototype, "referrerpolicy");
ro([
  p
], Te.prototype, "rel");
ro([
  p
], Te.prototype, "target");
ro([
  p
], Te.prototype, "type");
class Ql extends Te {
}
io(Ql, eo);
Ql.define(Yp);
const td = {
  darkRed: "dark-red",
  cranberry: "cranberry",
  red: "red",
  pumpkin: "pumpkin",
  peach: "peach",
  marigold: "marigold",
  gold: "gold",
  brass: "brass",
  brown: "brown",
  forest: "forest",
  seafoam: "seafoam",
  darkGreen: "dark-green",
  lightTeal: "light-teal",
  teal: "teal",
  steel: "steel",
  blue: "blue",
  royalBlue: "royal-blue",
  cornflower: "cornflower",
  navy: "navy",
  lavender: "lavender",
  purple: "purple",
  grape: "grape",
  lilac: "lilac",
  pink: "pink",
  magenta: "magenta",
  plum: "plum",
  beige: "beige",
  mink: "mink",
  platinum: "platinum",
  anchor: "anchor"
}, ba = {
  neutral: "neutral",
  colorful: "colorful",
  ...td
}, Zp = `${b.prefix}-avatar`, Ue = {
  fastOutSlowInMin: Bp,
  fastEase: Yl,
  nullEasing: kn
}, Jp = S`${F("inline-grid")} :host{position:relative;place-items:center;place-content:center;grid-template:1fr/1fr;flex-shrink:0;width:32px;height:32px;font-family:${I};font-weight:${gt};font-size:${it};border-radius:${Ut};color:${yt};background-color:${wi};contain:layout style}.monogram,.default-icon{grid-area:1/1/-1/-1}.monogram:empty{display:none}.default-slot:is(.has-slotted,:has-slotted)~.default-icon,.default-slot:is(.has-slotted,:has-slotted)~.monogram,:host(:is([name]):not([name=''])) .default-icon,:host(:is([initials]):not([initials=''])) .default-icon{display:none}.default-icon,::slotted(svg){width:20px;height:20px;font-size:20px}::slotted(img){box-sizing:border-box;width:100%;height:100%;border-radius:${Ut}}::slotted([slot='badge']){position:absolute;bottom:0;right:0;box-shadow:0 0 0 ${U} ${G}}:host([size='64']) ::slotted([slot='badge']),:host([size='72']) ::slotted([slot='badge']),:host([size='96']) ::slotted([slot='badge']),:host([size='120']) ::slotted([slot='badge']),:host([size='128']) ::slotted([slot='badge']){box-shadow:0 0 0 ${Xt} ${G}}:host([size='16']),:host([size='20']),:host([size='24']){font-size:${Di};font-weight:${ot}}:host([size='16']){width:16px;height:16px}:host([size='20']){width:20px;height:20px}:host([size='24']){width:24px;height:24px}:host([size='16']) .default-icon,:host([size='16']) ::slotted(svg){width:12px;height:12px;font-size:12px}:host([size='20']) .default-icon,:host([size='24']) .default-icon,:host([size='20']) ::slotted(svg),:host([size='24']) ::slotted(svg){width:16px;height:16px;font-size:16px}:host([size='28']){width:28px;height:28px;font-size:${ct}}:host([size='36']){width:36px;height:36px}:host([size='40']){width:40px;height:40px}:host([size='48']),:host([size='56']){font-size:${Gt}}:host([size='48']){width:48px;height:48px}:host([size='48']) .default-icon,:host([size='48']) ::slotted(svg){width:24px;height:24px;font-size:24px}:host([size='56']){width:56px;height:56px}:host([size='56']) .default-icon,:host([size='56']) ::slotted(svg){width:28px;height:28px;font-size:28px}:host([size='64']),:host([size='72']),:host([size='96']){font-size:${Yo}}:host([size='64']) .default-icon,:host([size='72']) .default-icon,:host([size='64']) ::slotted(svg),:host([size='72']) ::slotted(svg){width:32px;height:32px;font-size:32px}:host([size='64']){width:64px;height:64px}:host([size='72']){width:72px;height:72px}:host([size='96']){width:96px;height:96px}:host([size='96']) .default-icon,:host([size='120']) .default-icon,:host([size='128']) .default-icon,:host([size='96']) ::slotted(svg),:host([size='120']) ::slotted(svg),:host([size='128']) ::slotted(svg){width:48px;height:48px;font-size:48px}:host([size='120']),:host([size='128']){font-size:${Ur}}:host([size='120']){width:120px;height:120px}:host([size='128']){width:128px;height:128px}:host([shape='square']){border-radius:${D}}:host([shape='square'][size='20']),:host([shape='square'][size='24']){border-radius:${ve}}:host([shape='square'][size='56']),:host([shape='square'][size='64']),:host([shape='square'][size='72']){border-radius:${Fl}}:host([shape='square'][size='96']),:host([shape='square'][size='120']),:host([shape='square'][size='128']){border-radius:${Hl}}:host([data-color='brand']){color:${pl};background-color:${fa}}:host([data-color='dark-red']){color:${Iu};background-color:${Mu}}:host([data-color='cranberry']){color:${Bu};background-color:${zu}}:host([data-color='red']){color:${ru};background-color:${iu}}:host([data-color='pumpkin']){color:${ap};background-color:${np}}:host([data-color='peach']){color:${Qu};background-color:${Ju}}:host([data-color='marigold']){color:${gu};background-color:${Ll}}:host([data-color='gold']){color:${Fu};background-color:${Lu}}:host([data-color='brass']){color:${wu};background-color:${ku}}:host([data-color='brown']){color:${_u};background-color:${Su}}:host([data-color='forest']){color:${Tu};background-color:${Pu}}:host([data-color='seafoam']){color:${pp};background-color:${up}}:host([data-color='dark-green']){color:${Nu};background-color:${Eu}}:host([data-color='light-teal']){color:${ju};background-color:${Vu}}:host([data-color='teal']){color:${bp};background-color:${mp}}:host([data-color='steel']){color:${gp};background-color:${fp}}:host([data-color='blue']){color:${$u};background-color:${yu}}:host([data-color='royal-blue']){color:${hp};background-color:${cp}}:host([data-color='cornflower']){color:${Cu};background-color:${Au}}:host([data-color='navy']){color:${Zu};background-color:${Ku}}:host([data-color='lavender']){color:${Du};background-color:${Ru}}:host([data-color='purple']){color:${dp};background-color:${lp}}:host([data-color='grape']){color:${Ou};background-color:${Hu}}:host([data-color='lilac']){color:${qu};background-color:${Wu}}:host([data-color='pink']){color:${ep};background-color:${tp}}:host([data-color='magenta']){color:${Uu};background-color:${Xu}}:host([data-color='plum']){color:${sp};background-color:${rp}}:host([data-color='beige']){color:${xu};background-color:${vu}}:host([data-color='mink']){color:${Yu};background-color:${Gu}}:host([data-color='platinum']){color:${ip};background-color:${op}}:host([data-color='anchor']){color:${bu};background-color:${mu}}:host([active]){transform:perspective(1px);transition-property:transform,opacity;transition-duration:${ir},${Er};transition-delay:${Ue.fastEase},${Ue.nullEasing}}:host([active])::before{content:'';position:absolute;top:0;left:0;bottom:0;right:0;border-radius:inherit;transition-property:margin,opacity;transition-duration:${ir},${ga};transition-delay:${Ue.fastEase},${Ue.nullEasing}}:host([active])::before{box-shadow:${$p};border-style:solid;border-color:${fa}}:host([active][appearance='shadow'])::before{border-style:none;border-color:none}:host([active]:not([appearance='shadow']))::before{margin:calc(-2 * ${Xt});border-width:${Xt}}:host([size='56'][active]:not([appearance='shadow']))::before,:host([size='64'][active]:not([appearance='shadow']))::before{margin:calc(-2 * ${de});border-width:${de}}:host([size='72'][active]:not([appearance='shadow']))::before,:host([size='96'][active]:not([appearance='shadow']))::before,:host([size='120'][active]:not([appearance='shadow']))::before,:host([size='128'][active]:not([appearance='shadow']))::before{margin:calc(-2 * ${Ws});border-width:${Ws}}:host([size='20'][active][appearance])::before,:host([size='24'][active][appearance])::before,:host([size='28'][active][appearance])::before{box-shadow:${Zr}}:host([size='56'][active][appearance])::before,:host([size='64'][active][appearance])::before{box-shadow:${vn}}:host([size='72'][active][appearance])::before,:host([size='96'][active][appearance])::before,:host([size='120'][active][appearance])::before,:host([size='128'][active][appearance])::before{box-shadow:${kp}}:host([active][appearance='ring'])::before{box-shadow:none}:host([active='inactive']){opacity:0.8;transform:scale(0.875);transition-property:transform,opacity;transition-duration:${ir},${Er};transition-delay:${Ue.fastOutSlowInMin},${Ue.nullEasing}}:host([active='inactive'])::before{margin:0;opacity:0;transition-property:margin,opacity;transition-duration:${ir},${ga};transition-delay:${Ue.fastOutSlowInMin},${Ue.nullEasing}}@media screen and (prefers-reduced-motion:reduce){:host([active]){transition-duration:0.01ms}:host([active])::before{transition-duration:0.01ms;transition-delay:0.01ms}}`, Qp = C`<svg width=1em height=1em viewBox="0 0 20 20" class=default-icon fill=currentcolor aria-hidden=true><path d="M10 2a4 4 0 100 8 4 4 0 000-8zM7 6a3 3 0 116 0 3 3 0 01-6 0zm-2 5a2 2 0 00-2 2c0 1.7.83 2.97 2.13 3.8A9.14 9.14 0 0010 18c1.85 0 3.58-.39 4.87-1.2A4.35 4.35 0 0017 13a2 2 0 00-2-2H5zm-1 2a1 1 0 011-1h10a1 1 0 011 1c0 1.3-.62 2.28-1.67 2.95A8.16 8.16 0 0110 17a8.16 8.16 0 01-4.33-1.05A3.36 3.36 0 014 13z"></path></svg>`;
function tf() {
  return C`<slot class=default-slot ${xt("slottedDefaults")} ${J("defaultSlot")}></slot><span class=monogram ${J("monogram")}>${(o) => o.initials}</span> ${Qp}<slot name=badge></slot>`;
}
const ef = tf(), of = {
  name: Zp,
  registry: b.registry,
  styles: Jp,
  template: ef
}, rf = /[\(\[\{][^\)\]\}]*[\)\]\}]/g, sf = /[\0-\u001F\!-/:-@\[-`\{-\u00BF\u0250-\u036F\uD800-\uFFFF]/g, nf = /^(?:\d[\d\s]*\d|\d[\d\s]*(?:ext|x)\s*\d+)$/i, af = /\s+/g, lf = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7AF\uD7B0-\uD7FF\u3040-\u309F\u30A0-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]|[\uD840-\uD869][\uDC00-\uDED6]/;
function df(o, t, e) {
  let i = "";
  const r = o.split(" ");
  return r.length !== 0 && (i += r[0].charAt(0).toUpperCase()), e || (r.length === 2 ? i += r[1].charAt(0).toUpperCase() : r.length === 3 && (i += r[2].charAt(0).toUpperCase())), t && i.length > 1 ? i.charAt(1) + i.charAt(0) : i;
}
function cf(o) {
  return o = o.replace(rf, ""), o = o.replace(sf, ""), o = o.replace(af, " "), o = o.trim(), o;
}
function ed(o, t, e) {
  return !o || (o = cf(o), lf.test(o) || !e?.allowPhoneInitials && nf.test(o)) ? "" : df(o, t, e?.firstInitialOnly);
}
var hf = Object.defineProperty, ji = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && hf(t, e, r), r;
};
class Ko extends T {
  constructor() {
    super(), this.slottedDefaults = [], this.elementInternals = this.attachInternals(), this.elementInternals.role = "img";
  }
  /**
   * Handles changes to the default slot element reference.
   *
   * Toggles the `has-slotted` class on the slot element for browsers that do not
   * support the `:has-slotted` CSS selector. Defers cleanup using
   * `Updates.enqueue` to avoid DOM mutations during hydration that could
   * corrupt binding markers.
   *
   * @internal
   */
  defaultSlotChanged() {
    if (!CSS.supports("selector(:has-slotted)")) {
      const t = this.defaultSlot.assignedElements();
      this.defaultSlot.classList.toggle("has-slotted", t.length > 0);
    }
    Z.enqueue(() => {
      this.cleanupSlottedContent();
    });
  }
  /**
   * Updates the monogram text content when the ref is captured.
   *
   * @internal
   */
  monogramChanged() {
    this.updateMonogram();
  }
  /**
   * Handles changes to the slotted default content.
   *
   * Normalizes the DOM, toggles the `has-slotted` class on the default slot element
   * for browsers that do not support the `:has-slotted` CSS selector, and removes
   * empty text nodes from the default slot to keep the DOM clean.
   *
   * @internal
   */
  slottedDefaultsChanged() {
    this.defaultSlot && this.cleanupSlottedContent();
  }
  /**
   * Handles changes to the name attribute.
   * @internal
   */
  nameChanged() {
    this.updateMonogram();
  }
  /**
   * Handles changes to the initials attribute.
   * @internal
   */
  initialsChanged() {
    this.updateMonogram();
  }
  /**
   * Generates and sets the initials for the template.
   * Subclasses should override this to provide custom initials logic.
   *
   * @internal
   */
  generateInitials() {
    return this.initials || ed(this.name, window.getComputedStyle(this).direction === "rtl");
  }
  /**
   * Updates the monogram element's text content with the generated initials.
   *
   * @internal
   */
  updateMonogram() {
    this.monogram && (this.monogram.textContent = this.generateInitials() ?? "");
  }
  /**
   * Normalizes the DOM and removes empty text nodes from the default slot.
   *
   * @internal
   */
  cleanupSlottedContent() {
    this.normalize(), CSS.supports("selector(:has-slotted)") || this.defaultSlot.classList.toggle("has-slotted", !!this.slottedDefaults.length), this.innerText.trim() || this.slottedDefaults.forEach((t) => {
      t.nodeType === Node.TEXT_NODE && t.remove();
    });
  }
}
ji([
  A
], Ko.prototype, "defaultSlot");
ji([
  A
], Ko.prototype, "monogram");
ji([
  A
], Ko.prototype, "slottedDefaults");
ji([
  p
], Ko.prototype, "name");
ji([
  p
], Ko.prototype, "initials");
var uf = Object.defineProperty, Sn = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && uf(t, e, r), r;
};
const Wi = class Xs extends Ko {
  /**
   * Handles changes to observable properties
   * @internal
   * @param source - the source of the change
   * @param propertyName - the property name being changed
   */
  handleChange(t, e) {
    switch (e) {
      case "color":
      case "colorId":
        this.generateColor();
        break;
    }
  }
  /**
   * Generates and sets the initials for the template
   * @internal
   */
  generateInitials() {
    if (!this.name && !this.initials)
      return;
    const t = this.size ?? 32;
    return this.initials || ed(this.name, window.getComputedStyle(this).direction === "rtl", {
      firstInitialOnly: t <= 16
    });
  }
  /**
   * Sets the data-color attribute used for the visual presentation
   * @internal
   */
  generateColor() {
    const t = this.color === ba.colorful;
    this.currentColor, this.currentColor = t && this.colorId ? this.colorId : t ? Xs.colors[ff(this.name ?? "") % Xs.colors.length] : this.color ?? ba.neutral, this.setAttribute("data-color", this.currentColor);
  }
  connectedCallback() {
    super.connectedCallback(), z.getNotifier(this).subscribe(this), this.generateColor();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), z.getNotifier(this).unsubscribe(this);
  }
};
Wi.colors = Object.values(td);
Sn([
  p({ converter: Nt })
], Wi.prototype, "size");
Sn([
  p
], Wi.prototype, "color");
Sn([
  p({ attribute: "color-id" })
], Wi.prototype, "colorId");
let pf = Wi;
const ff = (o) => {
  let t = 0;
  for (let e = o.length - 1; e >= 0; e--) {
    const i = o.charCodeAt(e), r = e % 8;
    t ^= (i << r) + (i >> 8 - r);
  }
  return t;
};
pf.define(of);
const gf = `${b.prefix}-badge`, od = S.partial`${F("inline-flex")} :host{position:relative;box-sizing:border-box;align-items:center;justify-content:center;font-family:${I};font-weight:${gt};font-size:${ct};line-height:${vt};min-width:20px;height:20px;padding-inline:calc(${Et} + ${dt});border-radius:${Ut};border-color:${bt};background-color:${xl};color:${De};contain:content}::slotted(svg){font-size:12px}:host(:not([appearance='ghost']))::after{position:absolute;content:'';top:0;left:0;bottom:0;right:0;border-style:solid;border-width:${U};border-color:inherit;border-radius:inherit}`, id = S.partial`:host([size='tiny']){width:6px;height:6px;font-size:4px;line-height:4px;padding-inline:0;min-width:unset}:host([size='tiny']) ::slotted(svg){font-size:6px}:host([size='extra-small']){width:10px;height:10px;font-size:6px;line-height:6px;padding-inline:0;min-width:unset}:host([size='extra-small']) ::slotted(svg){font-size:10px}:host([size='small']){min-width:16px;height:16px;font-size:${Di};line-height:${Yr};padding-inline:calc(${dt} + ${dt})}:host([size='small']) ::slotted(svg){font-size:12px}:host([size='large']){min-width:24px;height:24px;font-size:${ct};line-height:${vt};padding-inline:calc(${Et} + ${dt})}:host([size='large']) ::slotted(svg){font-size:16px}:host([size='extra-large']){min-width:32px;height:32px;font-size:${ct};line-height:${vt};padding-inline:calc(${oe} + ${dt})}:host([size='extra-large']) ::slotted(svg){font-size:20px}`, rd = S.partial`:host([color='danger']){background-color:${Cl};color:${De}}:host([color='important']){background-color:${Q};color:${G}}:host([color='informative']){background-color:${Uh};color:${yt}}:host([color='severe']){background-color:${Il};color:${De}}:host([color='subtle']){background-color:${G};color:${Q}}:host([color='success']){background-color:${Nl};color:${De}}:host([color='warning']){background-color:${uu};color:${qh}}`, sd = S.partial`:host([appearance='ghost']){color:${Vr};background-color:initial}:host([appearance='ghost'][color='danger']){color:${Bl}}:host([appearance='ghost'][color='important']){color:${Q}}:host([appearance='ghost'][color='informative']){color:${yt}}:host([appearance='ghost'][color='severe']){color:${Tl}}:host([appearance='ghost'][color='subtle']){color:${zo}}:host([appearance='ghost'][color='success']){color:${du}}:host([appearance='ghost'][color='warning']){color:${mn}}`, mf = S.partial`:host([appearance='outline']){border-color:currentColor;color:${Vr};background-color:initial}:host([appearance='outline'][color='danger']){color:${Bl}}:host([appearance='outline'][color='important']){color:${yt};border-color:${Ne}}:host([appearance='outline'][color='informative']){color:${yt};border-color:${Ii}}:host([appearance='outline'][color='severe']){color:${Tl}}:host([appearance='outline'][color='subtle']){color:${pl}}:host([appearance='outline'][color='success']){color:${lu}}:host([appearance='outline'][color='warning']){color:${mn}}`, bf = S.partial`:host([appearance='tint']){background-color:${kl};color:${Wh};border-color:${Sl}}:host([appearance='tint'][color='danger']){background-color:${Al};color:${gn};border-color:${zl}}:host([appearance='tint'][color='important']){background-color:${yt};color:${G};border-color:${bt}}:host([appearance='tint'][color='informative']){background-color:${Xh};color:${yt};border-color:${Ii}}:host([appearance='tint'][color='severe']){background-color:${Ml};color:${cu};border-color:${Pl}}:host([appearance='tint'][color='subtle']){background-color:${G};color:${yt};border-color:${Ii}}:host([appearance='tint'][color='success']){background-color:${El};color:${au};border-color:${nu}}:host([appearance='tint'][color='warning']){background-color:${hu};color:${mn};border-color:${pu}}`, vf = S`:host([shape='square']){border-radius:${Xr}}:host([shape='rounded']){border-radius:${D}}:host([shape='rounded']:is([size='tiny'],[size='extra-small'],[size='small'])){border-radius:${ve}}${bf} ${mf} ${sd} ${rd} ${id} ${od} @media (forced-colors:active){:host,:host([appearance='outline']),:host([appearance='tint']){border-color:CanvasText}}`;
function xf(o = {}) {
  return C`${Pe(o)}<slot>${Yt(o.defaultContent)}</slot>${oo(o)}`;
}
const yf = xf(), $f = {
  name: gf,
  registry: b.registry,
  styles: vf,
  template: yf
};
class nd extends T {
}
io(nd, eo);
nd.define($f);
function _n(o = {}) {
  return C`<template @click=${(t, e) => t.clickHandler(e.event)} @keypress=${(t, e) => t.keypressHandler(e.event)}>${Pe(o)} <span class=content part=content><slot ${xt("defaultSlottedContent")}></slot></span>${oo(o)}</template>`;
}
const kf = _n(), wf = {
  name: jp,
  registry: b.registry,
  styles: ts,
  template: kf
};
function Ve(o) {
  const t = o.ownerDocument;
  o?.isConnected && o?.hasAttribute("autofocus") && // Note: opacity=0 is considered visible based on the native `autofocus` implementation
  o?.checkVisibility?.({ contentVisibilityAuto: !0, visibilityProperty: !0 }) && [null, o, t.body, t.documentElement].includes(t.activeElement) && Z.enqueue(() => {
    o.focus();
  });
}
var Sf = Object.defineProperty, he = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Sf(t, e, r), r;
};
class Kt extends T {
  constructor() {
    super(), this.disabledFocusable = !1, this.elementInternals = this.attachInternals(), this.elementInternals.role = "button";
  }
  /**
   * Handles changes to the disabled attribute. If the button is disabled, it
   * should not be focusable.
   *
   * @param previous - the previous disabled value
   * @param next - the new disabled value
   * @internal
   */
  disabledChanged() {
    this.setTabIndex();
  }
  /**
   * Sets the element's internal disabled state when the element is focusable while disabled.
   *
   * @param previous - the previous disabledFocusable value
   * @param next - the current disabledFocusable value
   * @internal
   */
  disabledFocusableChanged(t, e) {
    this.elementInternals && (this.elementInternals.ariaDisabled = `${!!e}`);
  }
  /**
   * The associated form element.
   *
   * @public
   */
  get form() {
    return this.elementInternals.form;
  }
  /**
   * A reference to all associated label elements.
   *
   * @public
   */
  get labels() {
    return Object.freeze(Array.from(this.elementInternals.labels));
  }
  /**
   * Removes the form submission fallback control when the type changes.
   *
   * @param previous - the previous type value
   * @param next - the new type value
   * @internal
   */
  typeChanged(t, e) {
    e !== rr.submit && (this.formSubmissionFallbackControl?.remove(), this.shadowRoot?.querySelector('slot[name="internal"]')?.remove());
  }
  /**
   * Handles the button click event.
   *
   * @param e - The event object
   * @internal
   */
  clickHandler(t) {
    if (t && this.disabledFocusable) {
      t.stopImmediatePropagation();
      return;
    }
    return this.press(), !0;
  }
  connectedCallback() {
    super.connectedCallback(), this.elementInternals.ariaDisabled = `${!!this.disabledFocusable}`, this.setTabIndex(), Ve(this);
  }
  /**
   * This fallback creates a new slot, then creates a submit button to mirror the custom element's
   * properties. The submit button is then appended to the slot and the form is submitted.
   *
   * @internal
   * @privateRemarks
   * This is a workaround until {@link https://github.com/WICG/webcomponents/issues/814 | WICG/webcomponents/issues/814} is resolved.
   */
  createAndInsertFormSubmissionFallbackControl() {
    const t = this.formSubmissionFallbackControlSlot ?? document.createElement("slot");
    t.setAttribute("name", "internal"), this.shadowRoot?.appendChild(t), this.formSubmissionFallbackControlSlot = t;
    const e = this.formSubmissionFallbackControl ?? document.createElement("button");
    e.style.display = "none", e.setAttribute("type", "submit"), e.setAttribute("slot", "internal"), this.formNoValidate && e.toggleAttribute("formnovalidate", !0), this.elementInternals.form?.id && e.setAttribute("form", this.elementInternals.form.id), this.name && e.setAttribute("name", this.name), this.value && e.setAttribute("value", this.value), this.formAction && e.setAttribute("formaction", this.formAction ?? ""), this.formEnctype && e.setAttribute("formenctype", this.formEnctype ?? ""), this.formMethod && e.setAttribute("formmethod", this.formMethod ?? ""), this.formTarget && e.setAttribute("formtarget", this.formTarget ?? ""), this.append(e), this.formSubmissionFallbackControl = e;
  }
  /**
   * Invoked when a connected component's form or fieldset has its disabled state changed.
   *
   * @param disabled - the disabled value of the form / fieldset
   *
   * @internal
   */
  formDisabledCallback(t) {
    this.disabled = t;
  }
  /**
   * Handles keypress events for the button.
   *
   * @param e - the keyboard event
   * @returns - the return value of the click handler
   * @public
   */
  keypressHandler(t) {
    if (t && this.disabledFocusable) {
      t.stopImmediatePropagation();
      return;
    }
    if (t.key === "Enter" || t.key === " ") {
      this.click();
      return;
    }
    return !0;
  }
  /**
   * Presses the button.
   *
   * @public
   */
  press() {
    switch (this.type) {
      case rr.reset: {
        this.resetForm();
        break;
      }
      case rr.submit: {
        this.submitForm();
        break;
      }
    }
  }
  /**
   * Resets the associated form.
   *
   * @public
   */
  resetForm() {
    this.elementInternals.form?.reset();
  }
  /**
   * Sets the `tabindex` attribute based on the disabled state of the button.
   *
   * @internal
   */
  setTabIndex() {
    if (this.disabled) {
      this.removeAttribute("tabindex");
      return;
    }
    this.tabIndex = Number(this.getAttribute("tabindex") ?? 0) < 0 ? -1 : 0;
  }
  /**
   * Submits the associated form.
   *
   * @internal
   */
  submitForm() {
    if (!(!this.elementInternals.form || this.disabled || this.type !== rr.submit)) {
      if (!this.name && !this.formAction && !this.formEnctype && !this.formAttribute && !this.formMethod && !this.formNoValidate && !this.formTarget) {
        this.elementInternals.form.requestSubmit();
        return;
      }
      try {
        this.elementInternals.setFormValue(this.value ?? ""), this.elementInternals.form.requestSubmit(this);
      } catch {
        this.createAndInsertFormSubmissionFallbackControl(), this.elementInternals.setFormValue(null), this.elementInternals.form.requestSubmit(this.formSubmissionFallbackControl);
      }
    }
  }
}
Kt.formAssociated = !0;
he([
  A
], Kt.prototype, "defaultSlottedContent");
he([
  p({ mode: "boolean" })
], Kt.prototype, "disabled");
he([
  p({ attribute: "disabled-focusable", mode: "boolean" })
], Kt.prototype, "disabledFocusable");
he([
  p({ attribute: "formaction" })
], Kt.prototype, "formAction");
he([
  p({ attribute: "form" })
], Kt.prototype, "formAttribute");
he([
  p({ attribute: "formenctype" })
], Kt.prototype, "formEnctype");
he([
  p({ attribute: "formmethod" })
], Kt.prototype, "formMethod");
he([
  p({ attribute: "formnovalidate", mode: "boolean" })
], Kt.prototype, "formNoValidate");
he([
  p({ attribute: "formtarget" })
], Kt.prototype, "formTarget");
he([
  p
], Kt.prototype, "name");
he([
  p
], Kt.prototype, "type");
he([
  p
], Kt.prototype, "value");
class qi extends Kt {
}
io(qi, eo);
qi.define(wf);
const _f = `${b.prefix}-checkbox`, Nr = CSS.supports("anchor-name: --a"), Af = "anchor" in HTMLElement.prototype, ad = CSS.supports("selector(:state(g))"), va = /* @__PURE__ */ new Map();
function Y(o) {
  return va.get(o) ?? va.set(o, ad ? `:state(${o})` : `[state--${o}]`).get(o);
}
function L(o, t, e) {
  if (!(!t || !o)) {
    if (!ad) {
      o.shadowRoot.host.toggleAttribute(`state--${t}`, e);
      return;
    }
    if (e ?? !o.states.has(t)) {
      o.states.add(t);
      return;
    }
    o.states.delete(t);
  }
}
const As = /* @__PURE__ */ new WeakMap();
function Cf(o, t) {
  if (!o || !t)
    return !1;
  if (As.has(o))
    return As.get(o).has(t);
  const e = new Set(Object.values(o));
  return As.set(o, e), e.has(t);
}
function ld(o, t = "", e = "", i, r = "") {
  L(o, `${r}${t}`, !1), (!i || Cf(i, e)) && L(o, `${r}${e}`, !0);
}
Y("active");
const zf = Y("bad-input"), P = Y("checked"), Bf = Y("custom-error"), Ef = Y("description"), Wt = Y("disabled"), M = ":is([disabled], :disabled)";
Y("error");
const Nf = Y("flip-block"), Mf = Y("focus-visible");
Y("has-message");
const co = Y("indeterminate"), Mo = Y("multiple"), If = Y("open"), Pf = Y("pattern-mismatch"), Tf = Y("placeholder-shown"), st = Y("pressed"), Lf = Y("range-overflow"), Ff = Y("range-underflow"), Hf = Y("required"), Cs = Y("selected"), Of = Y("step-mismatch"), xa = Y("submenu"), Rf = Y("too-long"), Df = Y("too-short"), Vf = Y("type-mismatch"), jf = Y("user-invalid"), Wf = Y("valid"), qf = Y("value-missing"), Xf = S`${F("inline-flex")} :host{--size:16px;background-color:${G};border-radius:${ve};border:${U} solid ${Ne};box-sizing:border-box;cursor:pointer;position:relative;width:var(--size)}:host,.indeterminate-indicator,.checked-indicator{aspect-ratio:1}:host(:hover){border-color:${So}}:host(:active){border-color:${_o}}:host(${P}:hover){background-color:${Do};border-color:${tu}}:host(${P}:active){background-color:${Vo};border-color:${_l}}:host(:focus-visible){outline:none}:host(:not([slot='input']))::after{content:'';position:absolute;inset:-8px;box-sizing:border-box;outline:none;border:${Xt} solid ${bt};border-radius:${D}}:host(:not([slot='input']):focus-visible)::after{border-color:${Ft}}.indeterminate-indicator,.checked-indicator{color:${zo};inset:0;margin:auto;position:absolute}::slotted([slot='checked-indicator']),.checked-indicator{fill:currentColor;display:inline-flex;flex:1 0 auto;width:12px}:host(:not(${P})) *:is(::slotted([slot='checked-indicator']),.checked-indicator){display:none}:host(${P}),:host(${co}){border-color:${Ce}}:host(${P}),:host(${co}) .indeterminate-indicator{background-color:${wo}}:host(${co}) .indeterminate-indicator{border-radius:${ve};position:absolute;width:calc(var(--size)/2);inset:0}:host([size='large']){--size:20px}:host([size='large']) ::slotted([slot='checked-indicator']),:host([size='large']) .checked-indicator{width:16px}:host([shape='circular']),:host([shape='circular']) .indeterminate-indicator{border-radius:${Ut}}:host(${M}),:host(${M}${P}){background-color:${to};border-color:${ee}}:host(${M}){cursor:unset}:host(${M}${co}) .indeterminate-indicator{background-color:${ee}}:host(${M}${P}) .checked-indicator{color:${ee}}@media (forced-colors:active){:host{border-color:FieldText}:host(:not([slot='input']:focus-visible))::after{border-color:Canvas}:host(:not(${M}):hover),:host(${P}:not(${M}):hover),:host(:not([slot='input']):focus-visible)::after{border-color:Highlight}.indeterminate-indicator,.checked-indicator{color:HighlightText}:host(${P}),:host(${co}) .indeterminate-indicator{background-color:FieldText}:host(${P}:not(${M}):hover),:host(${co}:not(${M}):hover) .indeterminate-indicator{background-color:Highlight}:host(${M}){border-color:GrayText}:host(${M}${co}) .indeterminate-indicator{background-color:GrayText}:host(${M}),:host(${M}${P}) .checked-indicator{color:GrayText}}`, Uf = C.partial(
  /* html */
  '<svg fill=currentColor aria-hidden=true class=checked-indicator width=1em height=1em viewBox="0 0 12 12" xmlns=http://www.w3.org/2000/svg><path d="M9.76 3.2c.3.29.32.76.04 1.06l-4.25 4.5a.75.75 0 0 1-1.08.02L2.22 6.53a.75.75 0 0 1 1.06-1.06l1.7 1.7L8.7 3.24a.75.75 0 0 1 1.06-.04Z" fill=currentColor></path></svg>'
), Gf = C.partial(
  /* html */
  "<span class=indeterminate-indicator></span>"
);
function Yf(o = {}) {
  return C`<template @click=${(t, e) => t.clickHandler(e.event)} @input=${(t, e) => t.inputHandler(e.event)} @keydown=${(t, e) => t.keydownHandler(e.event)} @keyup=${(t, e) => t.keyupHandler(e.event)}><slot name=checked-indicator>${Yt(o.checkedIndicator)}</slot><slot name=indeterminate-indicator>${Yt(o.indeterminateIndicator)}</slot></template>`;
}
const Kf = Yf({
  checkedIndicator: Uf,
  indeterminateIndicator: Gf
}), Zf = {
  name: _f,
  registry: b.registry,
  styles: Xf,
  template: Kf
};
var Jf = Object.defineProperty, Bo = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Jf(t, e, r), r;
};
class xe extends T {
  constructor() {
    super(...arguments), this.initialValue = "on", this._keydownPressed = !1, this.dirtyChecked = !1, this.elementInternals = this.attachInternals(), this._validationFallbackMessage = "", this._value = this.initialValue;
  }
  /**
   * The element's current checked state.
   *
   * @public
   */
  get checked() {
    return z.track(this, "checked"), !!this._checked;
  }
  set checked(t) {
    this._checked = t, this.setFormValue(t ? this.value : null), this.setValidity(), this.setAriaChecked(), L(this.elementInternals, "checked", t), z.notify(this, "checked");
  }
  /**
   * Toggles the disabled state when the user changes the `disabled` property.
   *
   * @internal
   */
  disabledChanged(t, e) {
    this.disabled ? this.removeAttribute("tabindex") : this.tabIndex = Number(this.getAttribute("tabindex") ?? 0) < 0 ? -1 : 0, this.elementInternals.ariaDisabled = this.disabled ? "true" : "false", L(this.elementInternals, "disabled", this.disabled);
  }
  /**
   * Sets the disabled state when the `disabled` attribute changes.
   *
   * @param prev - the previous value
   * @param next - the current value
   * @internal
   */
  disabledAttributeChanged(t, e) {
    this.disabled = !!e;
  }
  /**
   * Updates the checked state when the `checked` attribute is changed, unless the checked state has been changed by the user.
   *
   * @param prev - The previous initial checked state
   * @param next - The current initial checked state
   * @internal
   */
  initialCheckedChanged(t, e) {
    this.dirtyChecked || (this.checked = !!e);
  }
  /**
   * Sets the value of the input when the `value` attribute changes.
   *
   * @param prev - The previous initial value
   * @param next - The current initial value
   * @internal
   */
  initialValueChanged(t, e) {
    this._value = e;
  }
  /**
   * Sets the validity of the control when the required state changes.
   *
   * @param prev - The previous required state
   * @param next - The current required state
   * @internal
   */
  requiredChanged(t, e) {
    this.elementInternals && (this.setValidity(), this.elementInternals.ariaRequired = this.required ? "true" : "false");
  }
  /**
   * The associated `<form>` element.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/form | `ElementInternals.form`} property.
   */
  get form() {
    return this.elementInternals.form;
  }
  /**
   * A reference to all associated `<label>` elements.
   *
   * @public
   */
  get labels() {
    return Object.freeze(Array.from(this.elementInternals.labels));
  }
  /**
   * The validation message. Uses the browser's default validation message for native checkboxes if not otherwise
   * specified (e.g., via `setCustomValidity`).
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/validationMessage | `ElementInternals.validationMessage`} property.
   */
  get validationMessage() {
    if (this.elementInternals?.validationMessage)
      return this.elementInternals.validationMessage;
    if (!this._validationFallbackMessage) {
      const t = document.createElement("input");
      t.type = "checkbox", t.required = !0, t.checked = !1, this._validationFallbackMessage = t.validationMessage;
    }
    return this._validationFallbackMessage;
  }
  /**
   * The element's validity state.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/validity | `ElementInternals.validity`} property.
   */
  get validity() {
    return this.elementInternals.validity;
  }
  /**
   * The current value of the input.
   *
   * @public
   */
  get value() {
    return z.track(this, "value"), this._value;
  }
  set value(t) {
    this._value = t, this.elementInternals && (this.setFormValue(t), this.setValidity()), z.notify(this, "value");
  }
  /**
   * Determines if the control can be submitted for constraint validation.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/willValidate | `ElementInternals.willValidate`} property.
   */
  get willValidate() {
    return this.elementInternals.willValidate;
  }
  /**
   * Checks the validity of the element and returns the result.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/checkValidity | `HTMLInputElement.checkValidity()`} method.
   */
  checkValidity() {
    return this.elementInternals.checkValidity();
  }
  /**
   * Toggles the checked state when the user clicks the element.
   *
   * @param e - the event object
   * @internal
   */
  clickHandler(t) {
    if (this.disabled)
      return;
    this.dirtyChecked = !0;
    const e = this.checked;
    return this.toggleChecked(), e !== this.checked && (this.$emit("change"), this.$emit("input")), !0;
  }
  connectedCallback() {
    super.connectedCallback(), this.disabled = !!this.disabledAttribute, this.setAriaChecked(), this.setValidity(), Ve(this);
  }
  /**
   * Updates the form value when a user changes the `checked` state.
   *
   * @param e - the event object
   * @internal
   */
  inputHandler(t) {
    return this.setFormValue(this.value), this.setValidity(), !0;
  }
  /**
   * Prevents scrolling when the user presses the space key, and sets a flag to indicate that the space key was pressed
   * down while the checkbox was focused.
   *
   * @param e - the event object
   * @internal
   */
  keydownHandler(t) {
    if (t.key !== " ")
      return !0;
    this._keydownPressed = !0;
  }
  /**
   * Toggles the checked state when the user releases the space key.
   *
   * @param e - the event object
   * @internal
   */
  keyupHandler(t) {
    if (!this._keydownPressed || t.key !== " ")
      return !0;
    this._keydownPressed = !1, this.click();
  }
  /**
   * Resets the form value to its initial value when the form is reset.
   *
   * @internal
   */
  formResetCallback() {
    this.checked = this.initialChecked ?? !1, this.dirtyChecked = !1, this.setValidity();
  }
  /**
   * Reports the validity of the element.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/reportValidity | `HTMLInputElement.reportValidity()`} method.
   */
  reportValidity() {
    return this.elementInternals.reportValidity();
  }
  /**
   * Sets the ARIA checked state.
   *
   * @param value - The checked state
   * @internal
   */
  setAriaChecked(t = this.checked) {
    this.elementInternals && (this.elementInternals.ariaChecked = t ? "true" : "false");
  }
  /**
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/setFormValue | `ElementInternals.setFormValue()`} method.
   *
   * @internal
   */
  setFormValue(t, e) {
    this.elementInternals?.setFormValue(t, t ?? e);
  }
  /**
   * Sets a custom validity message.
   *
   * @param message - The message to set
   * @public
   */
  setCustomValidity(t) {
    this.elementInternals.setValidity({ customError: !0 }, t), this.setValidity();
  }
  /**
   * Sets the validity of the control.
   *
   * @param flags - Validity flags to set.
   * @param message - Optional message to supply. If not provided, the control's `validationMessage` will be used.
   * @param anchor - Optional anchor to use for the validation message.
   *
   * @internal
   */
  setValidity(t, e, i) {
    if (this.elementInternals) {
      if (this.disabled || !this.required) {
        this.elementInternals.setValidity({});
        return;
      }
      this.elementInternals.setValidity(
        { valueMissing: !!this.required && !this.checked, ...t },
        e ?? this.validationMessage,
        i
      );
    }
  }
  /**
   * Toggles the checked state of the control.
   *
   * @param force - Forces the element to be checked or unchecked
   * @public
   */
  toggleChecked(t = !this.checked) {
    this.checked = t;
  }
}
xe.formAssociated = !0;
Bo([
  A
], xe.prototype, "disabled");
Bo([
  p({ attribute: "disabled", mode: "boolean" })
], xe.prototype, "disabledAttribute");
Bo([
  p({ attribute: "form" })
], xe.prototype, "formAttribute");
Bo([
  p({ attribute: "checked", mode: "boolean" })
], xe.prototype, "initialChecked");
Bo([
  p({ attribute: "value", mode: "fromView" })
], xe.prototype, "initialValue");
Bo([
  p
], xe.prototype, "name");
Bo([
  p({ mode: "boolean" })
], xe.prototype, "required");
var Qf = Object.defineProperty, tg = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Qf(t, e, r), r;
};
class dd extends xe {
  /**
   * Updates the indeterminate state when the `indeterminate` property changes.
   *
   * @param prev - the indeterminate state
   * @param next - the current indeterminate state
   * @internal
   */
  indeterminateChanged(t, e) {
    this.setAriaChecked(), L(this.elementInternals, "indeterminate", e);
  }
  constructor() {
    super(), this.elementInternals.role = "checkbox";
  }
  /**
   * Sets the ARIA checked state. If the `indeterminate` flag is true, the value will be 'mixed'.
   *
   * @internal
   * @override
   */
  setAriaChecked(t = this.checked) {
    if (this.indeterminate) {
      this.elementInternals.ariaChecked = "mixed";
      return;
    }
    super.setAriaChecked(t);
  }
  /**
   * Toggles the checked state of the control.
   *
   * @param force - Forces the element to be checked or unchecked
   * @public
   */
  toggleChecked(t = !this.checked) {
    this.indeterminate = !1, super.toggleChecked(t);
  }
}
tg([
  A
], dd.prototype, "indeterminate");
dd.define(Zf);
const eg = `${b.prefix}-compound-button`, og = S`${ts} :host,:host(:is([size])){gap:12px;height:auto;padding-top:14px;padding-inline:12px;padding-bottom:16px;font-size:${it};line-height:${ht}}.content{display:flex;flex-direction:column;text-align:start}::slotted([slot='description']){color:${be};line-height:100%;font-size:${ct};font-weight:${ot}}::slotted(svg),:host([size='large']) ::slotted(svg){font-size:40px;height:40px;width:40px}:host(:hover) ::slotted([slot='description']){color:${Uo}}:host(:active) ::slotted([slot='description']){color:${Go}}:host(:is([appearance='primary'],[appearance='primary']:is(:hover,:active))) ::slotted([slot='description']){color:${De}}:host(:is([appearance='transparent'],[appearance='subtle'],[appearance='subtle']:is(:hover,:active))) ::slotted([slot='description']){color:${be}}:host([appearance='transparent']:hover) ::slotted([slot='description']){color:${wr}}:host([appearance='transparent']:active) ::slotted([slot='description']){color:${Sr}}:host( :is( :disabled,:disabled[appearance],[disabled],[disabled][appearance],[disabled-focusable],[disabled-focusable][appearance] ) ) ::slotted([slot='description']){color:${et}}:host([size='small']){padding:8px;padding-bottom:10px}:host([icon-only]){min-width:52px;max-width:52px;padding:${oe}}:host([icon-only][size='small']){min-width:48px;max-width:48px;padding:${Et}}:host([icon-only][size='large']){min-width:56px;max-width:56px;padding:${me}}:host([size='large']){padding-top:18px;padding-inline:16px;padding-bottom:20px;font-size:${Gt};line-height:${re}}:host([size='large']) ::slotted([slot='description']){font-size:${it}}@media (forced-colors:active){:host([appearance='primary']:not(:hover,:focus-visible,:disabled,[disabled],[disabled-focusable])) ::slotted([slot='description']){color:HighlightText}}`;
function ig(o = {}) {
  return C`<template @click=${(t, e) => t.clickHandler(e.event)} @keypress=${(t, e) => t.keypressHandler(e.event)}>${Pe(o)} <span class=content part=content><slot ${xt("defaultSlottedContent")}></slot><slot name=description></slot></span>${oo(o)}</template>`;
}
const rg = ig(), sg = {
  name: eg,
  registry: b.registry,
  styles: og,
  template: rg
};
class ng extends qi {
}
ng.define(sg);
const ag = `${b.prefix}-counter-badge`, lg = S`:host([shape='rounded']){border-radius:${D}}:host([shape='rounded']:is([size='tiny'],[size='extra-small'],[size='small'])){border-radius:${ve}}${id} ${rd} ${sd} ${od} :host(:is([dot],[dot][appearance][size])){min-width:auto;width:6px;height:6px;padding:0}`;
function dg(o = {}) {
  return C`${Pe(o)} <span>${(t) => t.displayValue}</span> ${oo(o)}`;
}
const cg = dg(), hg = {
  name: ag,
  registry: b.registry,
  styles: lg,
  template: cg
};
var ug = Object.defineProperty, pg = Object.getOwnPropertyDescriptor, Xi = (o, t, e, i) => {
  for (var r = i > 1 ? void 0 : i ? pg(t, e) : t, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = (i ? n(t, e, r) : n(r)) || r);
  return i && r && ug(t, e, r), r;
};
class Zo extends T {
  constructor() {
    super(...arguments), this.elementInternals = this.attachInternals(), this.count = 0, this.overflowCount = 99, this.showZero = !1, this.dot = !1;
  }
  get displayValue() {
    const t = this.count ?? 0;
    return !this.showZero && t === 0 || this.dot ? "" : this.overflowCount > 0 && t > this.overflowCount ? `${this.overflowCount}+` : `${t}`;
  }
}
Xi([
  p({ converter: Nt })
], Zo.prototype, "count", 2);
Xi([
  p({ attribute: "overflow-count", converter: Nt })
], Zo.prototype, "overflowCount", 2);
Xi([
  p({ attribute: "show-zero", mode: "boolean" })
], Zo.prototype, "showZero", 2);
Xi([
  p({ mode: "boolean" })
], Zo.prototype, "dot", 2);
Xi([
  ie
], Zo.prototype, "displayValue", 1);
var fg = Object.defineProperty, es = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && fg(t, e, r), r;
};
class Jo extends Zo {
}
es([
  p
], Jo.prototype, "appearance");
es([
  p
], Jo.prototype, "color");
es([
  p
], Jo.prototype, "shape");
es([
  p
], Jo.prototype, "size");
io(Jo, eo);
Jo.define(hg);
const ho = {
  modal: "modal",
  nonModal: "non-modal",
  alert: "alert"
};
function cd(o, t = "-dialog") {
  return o?.nodeType !== Node.ELEMENT_NODE ? !1 : o.tagName.toLowerCase().endsWith(t);
}
const gg = `${b.prefix}-dialog`, mg = S`@layer base{:host{--dialog-backdrop:${Vs};--dialog-starting-scale:0.85}::backdrop{background:var(--dialog-backdrop,rgba(0,0,0,0.4))}dialog{background:${G};border-radius:${Hl};border:none;box-shadow:${Gl};color:${Q};max-height:100vh;padding:0;width:100%;max-width:600px}:host([type='non-modal']) dialog{inset:0;z-index:2;overflow:auto}@supports (max-height:1dvh){dialog{max-height:100dvh}}}@layer animations{@media (prefers-reduced-motion:no-preference){dialog,::backdrop{transition:display allow-discrete,opacity,overlay allow-discrete,scale;transition-duration:${qs};transition-timing-function:${qo};opacity:0}::backdrop{transition-timing-function:${kn}}[open],[open]::backdrop{opacity:1}dialog:not([open]){scale:var(--dialog-starting-scale);transition-timing-function:${Wo}}}@starting-style{[open],[open]::backdrop{opacity:0}dialog{scale:var(--dialog-starting-scale)}}}@media (forced-colors:active){@layer base{dialog{border:${U} solid ${bt}}}}`, bg = C`<dialog class=dialog part=dialog aria-modal=${(o) => o.dialogModal} aria-describedby=${(o) => o.dialogDescribedby} aria-labelledby=${(o) => o.dialogLabelledby} aria-label=${(o) => o.dialogLabel} role=${(o) => o.dialogRole} @click=${(o, t) => o.clickHandler(t.event)} @cancel=${(o) => o.hide()} ${J("dialog")}><div tabindex=-1></div><slot></slot></dialog>`, vg = {
  name: gg,
  registry: b.registry,
  styles: mg,
  template: bg
};
var xg = Object.defineProperty, yg = Object.getOwnPropertyDescriptor, Le = (o, t, e, i) => {
  for (var r = i > 1 ? void 0 : i ? yg(t, e) : t, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = (i ? n(t, e, r) : n(r)) || r);
  return i && r && xg(t, e, r), r;
};
class ye extends T {
  constructor() {
    super(...arguments), this.emitToggle = () => {
      this.$emit("toggle", {
        oldState: this.dialog.open ? "closed" : "open",
        newState: this.dialog.open ? "open" : "closed"
      });
    };
  }
  get dialogDescribedby() {
    if (this.dialog)
      return this.ariaDescribedby;
  }
  get dialogLabel() {
    if (this.dialog)
      return this.ariaLabel;
  }
  get dialogLabelledby() {
    if (this.dialog)
      return this.ariaLabelledby;
  }
  get dialogModal() {
    if (this.dialog && this.type !== ho.nonModal)
      return !0;
  }
  get dialogRole() {
    if (this.dialog && this.type === ho.alert)
      return "alertdialog";
  }
  connectedCallback() {
    super.connectedCallback(), Z.enqueue(() => {
      this.type = this.type ?? ho.modal;
    });
  }
  /**
   * Method to emit an event before the dialog's open state changes
   * HTML spec proposal: https://github.com/whatwg/html/issues/9733
   *
   * @public
   */
  emitBeforeToggle() {
    this.$emit("beforetoggle", {
      oldState: this.dialog.open ? "open" : "closed",
      newState: this.dialog.open ? "closed" : "open"
    });
  }
  /**
   * Method to show the dialog
   *
   * @public
   */
  show() {
    Z.enqueue(() => {
      this.emitBeforeToggle(), this.type === ho.alert || this.type === ho.modal ? this.dialog.showModal() : this.type === ho.nonModal && this.dialog.show(), this.querySelector("[autofocus]")?.focus?.(), this.emitToggle();
    });
  }
  /**
   * Method to hide the dialog
   *
   * @public
   */
  hide() {
    this.emitBeforeToggle(), this.dialog.close(), this.emitToggle();
  }
  /**
   * Handles click events on the dialog overlay for light-dismiss
   *
   * @public
   * @param event - The click event
   * @returns boolean
   */
  clickHandler(t) {
    return this.dialog.open && this.type !== ho.alert && t.target === this.dialog && this.hide(), !0;
  }
}
Le([
  A
], ye.prototype, "dialog", 2);
Le([
  p({ attribute: "aria-describedby" })
], ye.prototype, "ariaDescribedby", 2);
Le([
  p({ attribute: "aria-labelledby" })
], ye.prototype, "ariaLabelledby", 2);
Le([
  p({ attribute: "aria-label" })
], ye.prototype, "ariaLabel", 2);
Le([
  p
], ye.prototype, "type", 2);
Le([
  ie
], ye.prototype, "dialogDescribedby", 1);
Le([
  ie
], ye.prototype, "dialogLabel", 1);
Le([
  ie
], ye.prototype, "dialogLabelledby", 1);
Le([
  ie
], ye.prototype, "dialogModal", 1);
Le([
  ie
], ye.prototype, "dialogRole", 1);
ye.define(vg);
const $g = `${b.prefix}-dialog-body`, kg = S`${F("grid")} :host{background:${G};box-sizing:border-box;gap:${Pt};padding:${fo} ${zr};container:dialog-body/inline-size}.title{box-sizing:border-box;align-items:flex-start;background:${G};color:${Q};column-gap:8px;display:flex;font-family:${I};font-size:${Yo};font-weight:${gt};inset-block-start:0;justify-content:space-between;line-height:${Kr};margin-block-end:calc(${Pt} * -1);margin-block-start:calc(${fo} * -1);padding-block-end:${Pt};padding-block-start:${fo}}.content{box-sizing:border-box;color:${Q};font-family:${I};font-size:${it};font-weight:${ot};line-height:${ht};min-height:32px}.actions{box-sizing:border-box;background:${G};display:flex;flex-direction:column;gap:${Pt};inset-block-end:0;margin-block-end:calc(${fo} * -1);padding-block-end:${fo};padding-block-start:${xn}}::slotted([slot='title-action']){margin-inline-start:auto}::slotted([slot='title']){font:inherit;padding:0;margin:0}:not(:has(:is([slot='title'],[slot='title-action']))) .title{justify-content:end}@container (min-width:480px){.actions{align-items:center;flex-direction:row;justify-content:flex-end;margin-block-start:calc(${Pt} * -1);padding-block-start:${Pt}}}@media (min-height:480px){.title{position:sticky;z-index:1}.actions{position:sticky;z-index:2}}`, wg = C`<template><div class=title part=title><slot name=title></slot><slot name=title-action></slot><slot name=close @click=${(o, t) => o.clickHandler(t.event)}></slot></div><div class=content part=content><slot></slot></div><div class=actions part=actions><slot name=action></slot></div></template>`, Sg = {
  name: $g,
  registry: b.registry,
  styles: kg,
  template: wg
};
class _g extends T {
  /**
   * Handles click event for the close slot
   *
   * @param e - the click event
   * @internal
   */
  clickHandler(t) {
    if (!t.defaultPrevented) {
      const e = this.parentElement;
      cd(e) && e.hide();
    }
    return !0;
  }
}
_g.define(Sg);
const Qt = {
  horizontal: "horizontal",
  vertical: "vertical"
}, li = {
  /**
   * The divider semantically separates content
   */
  separator: "separator",
  /**
   * The divider has no semantic value and is for visual presentation only.
   */
  presentation: "presentation"
}, ya = Qt, Ag = `${b.prefix}-divider`, Cg = S`${F("flex")} :host{--_vertical-min-height:10px;contain:content}:host::after,:host::before{align-self:center;background:${Ii};box-sizing:border-box;content:'';display:flex;flex-grow:1;height:${U}}:host([inset]){padding:0 12px}:host ::slotted(*){color:${be};font-family:${I};font-size:${ct};font-weight:${ot};margin:0;padding:0 12px}:host([align-content='start'])::before,:host([align-content='end'])::after{flex-basis:12px;flex-grow:0;flex-shrink:0}:host([orientation='vertical']){align-items:center;flex-direction:column;height:100%}:host([orientation='vertical'][inset])::before{margin-top:12px}:host([orientation='vertical'][inset])::after{margin-bottom:12px}:host([orientation='vertical'])::before,:host([orientation='vertical'])::after{width:${U};min-height:var(--_vertical-min-height);height:100%}@supports not selector(:host(:has(*))){@scope{:scope:has(*){--_vertical-min-height:20px}}}:host(:has(*)){--_vertical-min-height:20px}:host([orientation='vertical']) ::slotted(*){display:flex;flex-direction:column;padding:12px 0;line-height:20px}:host([orientation='vertical'][align-content='start'])::before{min-height:8px}:host([orientation='vertical'][align-content='end'])::after{min-height:8px}:host([appearance='strong'])::before,:host([appearance='strong'])::after{background:${Me}}:host([appearance='strong']) ::slotted(*){color:${Q}}:host([appearance='brand'])::before,:host([appearance='brand'])::after{background:${wl}}:host([appearance='brand']) ::slotted(*){color:${Vr}}:host([appearance='subtle'])::before,:host([appearance='subtle'])::after{background:${Jh}}:host([appearance='subtle']) ::slotted(*){color:${yt}}@media (forced-colors:active){:host([appearance='strong'])::before,:host([appearance='strong'])::after,:host([appearance='brand'])::before,:host([appearance='brand'])::after,:host([appearance='subtle'])::before,:host([appearance='subtle'])::after,:host::after,:host::before{background:WindowText;color:WindowText}}`;
function zg() {
  return C`<slot></slot>`;
}
const Bg = zg(), Eg = {
  name: Ag,
  registry: b.registry,
  styles: Cg,
  template: Bg
};
var Ng = Object.defineProperty, hd = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Ng(t, e, r), r;
};
class An extends T {
  constructor() {
    super(...arguments), this.elementInternals = this.attachInternals();
  }
  connectedCallback() {
    super.connectedCallback(), this.elementInternals.role = this.role ?? li.separator, this.role !== li.presentation && (this.elementInternals.ariaOrientation = this.orientation ?? ya.horizontal);
  }
  /**
   * Sets the element's internal role when the role attribute changes.
   *
   * @param previous - the previous role value
   * @param next - the current role value
   * @internal
   */
  roleChanged(t, e) {
    this.$fastController.isConnected && (this.elementInternals.role = `${e ?? li.separator}`), e === li.presentation && (this.elementInternals.ariaOrientation = null);
  }
  /**
   * Sets the element's internal orientation when the orientation attribute changes.
   *
   * @param previous - the previous orientation value
   * @param next - the current orientation value
   * @internal
   */
  orientationChanged(t, e) {
    this.elementInternals.ariaOrientation = this.role !== li.presentation ? e ?? null : null, ld(this.elementInternals, t, e, ya);
  }
}
hd([
  p
], An.prototype, "role");
hd([
  p
], An.prototype, "orientation");
class Mg extends An {
}
Mg.define(Eg);
const di = {
  nonModal: "non-modal",
  modal: "modal",
  inline: "inline"
}, Ig = `${b.prefix}-drawer`, Pg = S`${F("block")} :host{--dialog-backdrop:${Vs}}:host([type='non-modal']) dialog[open]::backdrop{display:none}:host([type='non-modal']) dialog{position:fixed;top:0;bottom:0}:host([type='inline']){height:100%;width:fit-content}:host([type='inline']) dialog[open]{box-shadow:none;position:relative}:host([size='small']) dialog{width:320px;max-width:320px}:host([size='large']) dialog{width:940px;max-width:940px}:host([size='full']) dialog{width:100%;max-width:100%}:host([position='end']) dialog{margin-inline-start:auto;margin-inline-end:0}dialog{background:${G};border-radius:0;border:${U} solid ${bt};border-inline-end-color:${bt};border-inline-start-color:var(--drawer-separator,${bt});box-shadow:${Gl};box-sizing:border-box;color:${Q};font-family:${I};font-size:${it};font-weight:${ot};height:100%;line-height:${ht};margin-inline-end:auto;margin-inline-start:0;max-height:100vh;max-width:calc(100vw - ${zr});outline:none;padding:0;bottom:0;top:0;width:var(--drawer-width,592px);z-index:var(--drawer-elevation,1000)}dialog::backdrop{background:var(--dialog-backdrop)}@layer animations{@media (prefers-reduced-motion:no-preference){dialog{transition:display allow-discrete,opacity,overlay allow-discrete,transform;transition-duration:${qs};transition-timing-function:${qo}}:host dialog:not([open]){transform:translateX(-100%);transition-timing-function:${Wo}}:host([position='end']) dialog:not([open]){transform:translateX(100%);transition-timing-function:${Wo}}dialog[open]{transform:translateX(0)}dialog::backdrop{transition:display allow-discrete,opacity,overlay allow-discrete,scale;transition-duration:${qs};transition-timing-function:${qo};background:var(--dialog-backdrop,${Vs});opacity:0}dialog[open]::backdrop{opacity:1}dialog::backdrop{transition-timing-function:${kn}}}@starting-style{dialog[open]{transform:translateX(-100%)}:host([position='end']) dialog[open]{transform:translateX(100%)}dialog[open]::backdrop{opacity:0}}}`;
function Tg() {
  return C`<dialog class=dialog part=dialog aria-describedby=${(o) => o.dialogDescribedby} aria-labelledby=${(o) => o.dialogLabelledby} aria-label=${(o) => o.dialogLabel} aria-modal=${(o) => o.dialogModal} role=${(o) => o.dialogRole} @click=${(o, t) => o.clickHandler(t.event)} @cancel=${(o) => o.cancelHandler()} ${J("dialog")}><slot></slot></dialog>`;
}
const Lg = Tg(), Fg = {
  name: Ig,
  registry: b.registry,
  styles: Pg,
  template: Lg
};
var Hg = Object.defineProperty, Og = Object.getOwnPropertyDescriptor, Fe = (o, t, e, i) => {
  for (var r = i > 1 ? void 0 : i ? Og(t, e) : t, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = (i ? n(t, e, r) : n(r)) || r);
  return i && r && Hg(t, e, r), r;
};
class $e extends T {
  constructor() {
    super(...arguments), this.emitToggle = () => {
      this.$emit("toggle", {
        oldState: this.dialog.open ? "closed" : "open",
        newState: this.dialog.open ? "open" : "closed"
      });
    }, this.emitBeforeToggle = () => {
      this.$emit("beforetoggle", {
        oldState: this.dialog.open ? "open" : "closed",
        newState: this.dialog.open ? "closed" : "open"
      });
    };
  }
  get dialogDescribedby() {
    if (this.dialog)
      return this.ariaDescribedby;
  }
  get dialogLabel() {
    if (this.dialog)
      return this.ariaLabel;
  }
  get dialogLabelledby() {
    if (this.dialog)
      return this.ariaLabelledby;
  }
  get dialogModal() {
    if (this.dialog && this.type === di.modal)
      return !0;
  }
  get dialogRole() {
    return this.dialog && this.type === di.modal ? "dialog" : this.role;
  }
  connectedCallback() {
    super.connectedCallback(), Z.enqueue(() => {
      this.type = this.type ?? di.modal;
    });
  }
  /**
   * Method to show the drawer
   *
   * @public
   */
  show() {
    Z.enqueue(() => {
      this.emitBeforeToggle(), this.type === di.inline || this.type === di.nonModal ? this.dialog.show() : this.dialog.showModal(), this.querySelector("[autofocus]")?.focus?.(), this.emitToggle();
    });
  }
  /**
   * Method to hide the drawer
   *
   * @public
   */
  hide() {
    this.emitBeforeToggle(), this.dialog.close(), this.emitToggle();
  }
  /**
   * @public
   * @param event - The click event
   * @returns boolean - Always returns true
   * Handles click events on the drawer.
   */
  clickHandler(t) {
    return this.dialog.open && t.target === this.dialog && this.hide(), !0;
  }
  /**
   * Handles cancel events on the drawer.
   *
   * @public
   */
  cancelHandler() {
    this.hide();
  }
}
Fe([
  p
], $e.prototype, "type", 2);
Fe([
  p({ attribute: "aria-labelledby" })
], $e.prototype, "ariaLabelledby", 2);
Fe([
  p({ attribute: "aria-describedby" })
], $e.prototype, "ariaDescribedby", 2);
Fe([
  A
], $e.prototype, "role", 2);
Fe([
  A
], $e.prototype, "dialog", 2);
Fe([
  ie
], $e.prototype, "dialogDescribedby", 1);
Fe([
  ie
], $e.prototype, "dialogLabel", 1);
Fe([
  ie
], $e.prototype, "dialogLabelledby", 1);
Fe([
  ie
], $e.prototype, "dialogModal", 1);
Fe([
  ie
], $e.prototype, "dialogRole", 1);
$e.define(Fg);
const Rg = `${b.prefix}-drawer-body`, ud = S.partial`font-family:${I};font-size:${it};line-height:${ht};font-weight:${ot};`;
S.partial`font-family:${I};font-size:${it};line-height:${ht};font-weight:${gt};`;
S.partial`font-family:${I};font-size:${it};line-height:${ht};font-weight:${Gr};`;
const Dg = S.partial`font-family:${I};font-size:${Gt};line-height:${re};font-weight:${ot};`, pd = S.partial`font-family:${I};font-size:${ct};line-height:${vt};font-weight:${ot};`;
S.partial`font-family:${I};font-size:${ct};line-height:${vt};font-weight:${gt};`;
S.partial`font-family:${I};font-size:${ct};line-height:${vt};font-weight:${Gr};`;
S.partial`font-family:${I};font-size:${Di};line-height:${Yr};font-weight:${ot};`;
S.partial`font-family:${I};font-size:${Di};line-height:${Yr};font-weight:${gt};`;
const Vg = S.partial`font-family:${I};font-size:${Yo};line-height:${Kr};font-weight:${gt};`;
S.partial`font-family:${I};font-size:${Gt};line-height:${re};font-weight:${gt};`;
S.partial`font-family:${I};font-size:${Gt};line-height:${re};font-weight:${Gr};`;
S.partial`font-family:${I};font-size:${Rl};line-height:${ql};font-weight:${gt};`;
S.partial`font-family:${I};font-size:${Ol};line-height:${Wl};font-weight:${gt};`;
S.partial`font-family:${I};font-size:${Ur};line-height:${jl};font-weight:${gt};`;
S.partial`font-family:${I};font-size:${Dl};line-height:${Xl};font-weight:${gt};`;
S.partial`font-family:${I};font-size:${Vl};line-height:${Ul};font-weight:${gt};`;
const jg = S`${F("grid")} :host{box-sizing:border-box;grid-template-rows:min-content auto min-content;position:relative;height:100%;padding:${Sp};max-height:100svh}.header{display:flex;justify-content:space-between;align-items:center;${Vg}}.footer{display:flex;justify-content:flex-start;gap:${St}}::slotted([slot='title']){font:inherit;padding:0;margin:0}`;
function Wg() {
  return C`<div class=header part=header><slot name=title></slot><slot name=close @click=${(o, t) => o.clickHandler(t.event)}></slot></div><div class=content part=content><slot></slot></div><div class=footer part=footer><slot name=footer></slot></div>`;
}
const qg = Wg(), Xg = {
  name: Rg,
  registry: b.registry,
  styles: jg,
  template: qg
};
class Ug extends T {
  /**
   * Handles click event for the close slot
   *
   * @param e - the click event
   * @internal
   */
  clickHandler(t) {
    if (!t.defaultPrevented) {
      const e = this.parentElement;
      cd(e, "-drawer") && e.hide();
    }
    return !0;
  }
}
Ug.define(Xg);
const zs = {
  combobox: "combobox",
  dropdown: "dropdown"
}, Gg = `${b.prefix}-dropdown`, Yg = S`${F("inline-flex")} :host{--_indicator-size:20px;--_placeholder-color:${pn};--_initial-display:attr(initial-display raw-string,attr(placeholder raw-string,none));box-sizing:border-box;color:${Q};cursor:pointer}:host(${Tf}){color:var(--_placeholder-color)}.control{--control-border-color:${Me};appearance:none;background-color:${G};border-radius:${D};border:${U} solid ${bt};box-shadow:inset 0 0 0 ${U} var(--control-border-color);box-sizing:border-box;color:inherit;column-gap:${dt};display:inline-grid;grid-template-columns:1fr var(--_indicator-size);justify-content:space-between;min-width:160px;overflow:hidden;padding:${Pi} ${ge};white-space:normal;position:relative;text-align:start;width:100%;z-index:1;${ud}}:host([size='small']) .control{column-gap:${dt};padding:${jo} ${oe};${pd}}:host([size='large']) .control{column-gap:${me};padding:${Pt} ${St};${Dg}}:host(:not(:has([slot='control']))) slot[name='control']::before{content:var(--_initial-display)}@scope{:scope:not(:has([slot='control'])) slot[name='control']::before{content:var(--_initial-display)}}:host(:is(:not([value]),[value=''])) slot[name='control']::before{color:var(--_placeholder-color)}::slotted(:is(input,button)){all:unset}slot[name='control']::before,::slotted(:is(input,button)){grid-area:1/1}::slotted(button){cursor:pointer}::slotted(input){cursor:text;min-width:0;width:100%}::slotted(input)::placeholder{color:var(--_placeholder-color)}:where(slot[name='indicator']>*,::slotted([slot='indicator'])){all:unset;align-items:center;appearance:none;aspect-ratio:1;color:${yt};display:inline-flex;grid-area:1/2;justify-content:center;width:var(--_indicator-size)}:host([size='small']) :where(slot[name='indicator']>*,::slotted([slot='indicator'])){--_indicator-size:16px}:host([size='large']) :where(slot[name='indicator']>*,::slotted([slot='indicator'])){--_indicator-size:24px}.control::after,.control::before{content:''/'';inset:auto 0 0;pointer-events:none;position:absolute}.control::before{background-color:${Ne};height:${U}}.control::after{background-color:${Ce};height:${Xt};scale:0 1;transition:scale ${yn} ${qo}}:host(:where(:focus-within)) .control{border-radius:${D};box-shadow:inset 0 0 0 1px ${qr};outline:${Xt} solid ${Ft}}:host(:where(${If},:focus-within)) .control::after{scale:1 1;transition-duration:${Jr};transition-timing-function:${Wo}}:host([appearance='transparent']) .control{--control-border-color:${Cr};background-color:${qt};border-radius:${Xr}}.control:hover{--control-border-color:${Ao}}.control:hover::before{background-color:${So}}.control:hover::after{background-color:${Do}}.control:active{--control-border-color:${Ri}}.control:active::before{background-color:${_o}}.control:active::after{background-color:${Vo}}:host([appearance='transparent']) .control:is(:hover,:active){--control-border-color:${Cr}}:host([appearance='transparent']) .control:hover::after{background-color:${Ce}}:host([appearance='filled-darker']) .control{background-color:${Ni}}:host(:where([appearance='filled-lighter'],[appearance='filled-darker'])) .control{--control-border-color:${bt}}:host(:where([appearance='filled-lighter'],[appearance='filled-darker'])) .control:is(:hover,:active){--control-border-color:${bt}}:host(:where([appearance='filled-lighter'],[appearance='filled-darker'])) .control::before{background-color:initial}:host(:where([appearance='filled-lighter'],[appearance='filled-darker'])) .control:is(:hover,:active)::after{background-color:${Ce}}:host(${M}),:host(${M}) ::slotted(:where(button,input)){cursor:not-allowed}:host(${M}) .control::before,:host(${M}) .control::after{content:none}:host(${M}) .control:is(*,:active,:hover),:host(${M}) :where(slot[name='indicator']>*,::slotted([slot='indicator'])){--control-border-color:${ee};background-color:${to};color:${et}}::slotted(:not([slot]):not([popover])),::slotted([popover]:not(:popover-open)){display:none}@supports not (anchor-name:--anchor){:host{--listbox-max-height:50vh;--margin-offset:calc(${ht} + (${Pi} * 2) + ${U})}:host([size='small']){--margin-offset:calc(${vt} + (${jo} * 2) + ${U})}:host([size='large']){--margin-offset:calc(${re} + (${Pt} * 2) + ${U})}}@media (forced-colors:active){:host(${M}) .control{border-color:GrayText}:host(${M}) :where(slot[name='indicator']>*,::slotted([slot='indicator'])){color:GrayText}}`, Kg = C`<svg class=chevron-down-20-regular aria-hidden=true slot=indicator viewBox="0 0 20 20" ${J("indicator")}><path d="M15.85 7.65a.5.5 0 0 1 0 .7l-5.46 5.49a.55.55 0 0 1-.78 0L4.15 8.35a.5.5 0 1 1 .7-.7L10 12.8l5.15-5.16a.5.5 0 0 1 .7 0" fill=currentColor /></svg>`, Zg = C`<input @input=${(o, t) => o.inputHandler(t.event)} @change=${(o, t) => o.changeHandler(t.event)} aria-activedescendant=${(o) => o.activeDescendant} aria-controls=${(o) => o.listbox?.id ?? null} aria-labelledby=${(o) => o.ariaLabelledBy} aria-expanded=${(o) => !!o.open} aria-haspopup=listbox size=1 placeholder=${(o) => o.placeholder} role=combobox ?disabled=${(o) => o.disabled} value=${(o) => o.initialValue} slot=control ${J("control")}>`, Jg = C`<button aria-activedescendant=${(o) => o.activeDescendant} aria-controls=${(o) => o.listbox?.id ?? null} aria-expanded=${(o) => !!o.open} aria-haspopup=listbox role=combobox ?disabled=${(o) => o.disabled} type=button slot=control ${J("control")}>${(o) => o.displayValue}</button>`;
function Qg(o = {}) {
  return C`<template @click=${(t, e) => t.clickHandler(e.event)} @focusout=${(t, e) => t.focusoutHandler(e.event)} @keydown=${(t, e) => t.keydownHandler(e.event)} @mousedown=${(t, e) => t.mousedownHandler(e.event)}><div class=control><slot name=control ${J("controlSlot")}></slot><slot name=indicator ${J("indicatorSlot")}>${Yt(o.indicator)}</slot></div><slot @slotchange=${(t, e) => t.slotchangeHandler(e.event)}></slot></template>`;
}
const tm = Qg({
  indicator: Kg
}), em = {
  name: Gg,
  registry: b.registry,
  styles: Yg,
  template: tm
};
function $a(o, t = "-listbox") {
  return o?.nodeType !== Node.ELEMENT_NODE ? !1 : o.tagName.toLowerCase().endsWith(t);
}
const om = `${b.prefix}-listbox`;
function mo(o, t = "-option") {
  return o?.nodeType !== Node.ELEMENT_NODE ? !1 : o.tagName.toLowerCase().endsWith(t);
}
const im = `${b.prefix}-option`, Ye = {
  ltr: "ltr",
  rtl: "rtl"
}, fd = (o) => o.closest("[dir]")?.dir === "rtl" ? Ye.rtl : Ye.ltr;
function ka(o) {
  return o.closest("[lang]")?.lang ?? "en";
}
let rm = 0;
function ze(o = "id-") {
  const t = `${o}${rm++}`;
  return document.getElementById(t) ? ze(o) : t;
}
var sm = Object.defineProperty, nm = Object.getOwnPropertyDescriptor, _t = (o, t, e, i) => {
  for (var r = i > 1 ? void 0 : i ? nm(t, e) : t, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = (i ? n(t, e, r) : n(r)) || r);
  return i && r && sm(t, e, r), r;
};
const mt = class To extends T {
  constructor() {
    super(), this.activeIndex = 0, this.id = ze("dropdown-"), this.required = !1, this.type = zs.dropdown, this.repositionListbox = () => {
      this.frameId && cancelAnimationFrame(this.frameId), this.frameId = requestAnimationFrame(() => {
        const t = this.getBoundingClientRect(), e = window.innerWidth - t.right, i = t.left;
        this.listbox.style.minWidth = `${t.width}px`, this.listbox.style.top = `${t.top}px`, i + t.width > window.innerWidth || fd(this) === "rtl" && e - t.width > 0 ? (this.listbox.style.right = `${e}px`, this.listbox.style.left = "unset") : (this.listbox.style.left = `${i}px`, this.listbox.style.right = "unset");
      });
    }, this.elementInternals = this.attachInternals(), this._insertingControl = !1, this.searchTimeoutMs = 500, this.searchString = "", this.elementInternals.role = "presentation";
  }
  get activeDescendant() {
    if (this.open)
      return this.enabledOptions[this.activeIndex]?.id;
  }
  /**
   * Sets the active index when the active index property changes.
   *
   * @param prev - the previous active index
   * @param next - the current active index
   * @internal
   */
  activeIndexChanged(t, e) {
    if (typeof e == "number") {
      const i = this.matches(":has(:focus-visible)") ? e : -1;
      this.enabledOptions.forEach((r, s) => {
        r.toggleAttribute("active", s === i);
      }), this.open && this.enabledOptions[i]?.scrollIntoView({ block: "nearest" });
    }
  }
  /**
   * Updates properties on the control element when the control slot changes.
   *
   * @param prev - the previous control element
   * @param next - the current control element
   * @internal
   * @remarks
   * The control element is assigned to the dropdown via the control slot with manual slot assignment.
   */
  controlChanged(t, e) {
    e && (e.id = e.id || ze("input-"));
  }
  /**
   * Updates the disabled state of the options when the disabled property changes.
   *
   * @param prev - the previous disabled state
   * @param next - the current disabled state
   */
  disabledChanged(t, e) {
    this.listbox && Z.enqueue(() => {
      this.options.forEach((i) => {
        i.disabled = i.disabledAttribute || this.disabled;
      });
    });
  }
  get displayValue() {
    if (!this.$fastController.isConnected || !this.control || this.isCombobox && this.multiple)
      return L(this.elementInternals, "placeholder-shown", !1), "";
    this.listFormatter = this.listFormatter ?? new Intl.ListFormat(ka(this), {
      type: "conjunction",
      style: "narrow"
    });
    const t = this.listFormatter.format(this.selectedOptions.map((e) => e.text));
    return L(this.elementInternals, "placeholder-shown", !t), this.isCombobox ? t : t || this.placeholder;
  }
  /**
   * Updates properties on the listbox element when the listbox reference changes.
   *
   * @param prev - the previous listbox element
   * @param next - the current listbox element
   * @internal
   *
   * @remarks
   * The listbox element is assigned to the dropdown via the default slot with manual slot assignment.
   */
  listboxChanged(t, e) {
    if (t && z.getNotifier(this).unsubscribe(t), e) {
      e.dropdown = this, e.popover = "manual", e.tabIndex = -1;
      const i = z.getNotifier(this);
      if (i.subscribe(e), i.notify("multiple"), Z.enqueue(() => {
        this.options.forEach((r) => {
          r.disabled = r.disabledAttribute || this.disabled, r.name = this.name;
        }), this.enabledOptions.filter((r) => r.defaultSelected).forEach((r, s) => {
          r.selected = this.multiple || s === 0;
        }), this.setValidity();
      }), Nr) {
        const r = this.style.getPropertyValue("anchor-name") || ze("--dropdown-anchor-");
        this.style.setProperty("anchor-name", r), this.listbox.style.setProperty("position-anchor", r);
      }
    }
  }
  /**
   * Toggles between single and multiple selection modes when the `multiple` property changes.
   *
   * @param prev - the previous multiple state
   * @param next - the next multiple state
   * @internal
   */
  multipleChanged(t, e) {
    this.elementInternals.ariaMultiSelectable = e ? "true" : "false", L(this.elementInternals, "multiple", e), this.value = null;
  }
  /**
   * Updates the name of the options when the name property changes.
   *
   * @param prev - the previous name
   * @param next - the current name
   */
  nameChanged(t, e) {
    this.listbox && Z.enqueue(() => {
      this.options.forEach((i) => {
        i.name = e;
      });
    });
  }
  /**
   * Handles the open state of the dropdown.
   *
   * @param prev - the previous open state
   * @param next - the current open state
   *
   * @internal
   */
  openChanged(t, e) {
    L(this.elementInternals, "open", e), this.elementInternals.ariaExpanded = e ? "true" : "false", this.activeIndex = this.selectedIndex ?? -1, Nr || this.anchorPositionFallback(e);
  }
  /**
   * Changes the slotted control element based on the dropdown type.
   *
   * @param prev - the previous dropdown type
   * @param next - the current dropdown type
   * @internal
   */
  typeChanged(t, e) {
    this.$fastController.isConnected && this.insertControl();
  }
  /**
   * The collection of enabled options.
   * @public
   */
  get enabledOptions() {
    return this.listbox?.enabledOptions ?? Array.from(this.querySelectorAll("*")).filter((t) => mo(t) && !t.disabled);
  }
  /**
   * A reference to the first freeform option, if present.
   *
   * @internal
   */
  get freeformOption() {
    return this.enabledOptions.find((t) => t.freeform);
  }
  /**
   * Indicates whether the dropdown is a combobox.
   *
   * @internal
   */
  get isCombobox() {
    return this.type === zs.combobox;
  }
  /**
   * A reference to all associated label elements.
   *
   * @public
   */
  get labels() {
    return Object.freeze(Array.from(this.elementInternals.labels));
  }
  /**
   * The collection of all child options.
   *
   * @public
   */
  get options() {
    return this.listbox?.options ?? Array.from(this.querySelectorAll("*")).filter((t) => mo(t));
  }
  /**
   * The index of the first selected option, scoped to the enabled options.
   *
   * @internal
   * @remarks
   * This property is a reflection of {@link Listbox.selectedIndex}.
   */
  get selectedIndex() {
    return this.enabledOptions.findIndex((t) => t.selected) ?? -1;
  }
  /**
   * The collection of selected options.
   *
   * @public
   * @remarks
   * This property is a reflection of {@link Listbox.selectedOptions}.
   */
  get selectedOptions() {
    return this.listbox?.selectedOptions ?? [];
  }
  /**
   * The validation message. Uses the browser's default validation message for native checkboxes if not otherwise
   * specified (e.g., via `setCustomValidity`).
   *
   * @internal
   */
  get validationMessage() {
    if (this.elementInternals.validationMessage)
      return this.elementInternals.validationMessage;
    if (!this._validationFallbackMessage) {
      const t = document.createElement("input");
      t.type = "radio", t.name = "validation-message-fallback", t.required = !0, t.checked = !1, this._validationFallbackMessage = t.validationMessage;
    }
    return !this.disabled && this.required && this.listbox.selectedOptions.length === 0 ? this._validationFallbackMessage : "";
  }
  /**
   * The element's validity state.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/validity | `ElementInternals.validity`} property.
   */
  get validity() {
    return this.elementInternals.validity;
  }
  /**
   * The current value of the selected option.
   *
   * @public
   */
  get value() {
    return z.notify(this, "value"), this.enabledOptions.find((t) => t.selected)?.value ?? null;
  }
  set value(t) {
    this.multiple || (this.selectOption(this.enabledOptions.findIndex((e) => e.value === t)), z.track(this, "value"));
  }
  /**
   * Determines if the control can be submitted for constraint validation.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/willValidate | `ElementInternals.willValidate`} property.
   */
  get willValidate() {
    return this.elementInternals.willValidate;
  }
  /**
   * Handles the change events for the dropdown.
   *
   * @param e - the event object
   *
   * @public
   */
  changeHandler(t) {
    if (this === t.target)
      return !0;
    const e = this.isCombobox ? this.enabledOptions.findIndex((i) => i.text === this.control.value) : this.enabledOptions.indexOf(t.target);
    return this.selectOption(e, !0), !0;
  }
  /**
   * Checks the validity of the element and returns the result.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/checkValidity | `HTMLInputElement.checkValidity()`} method.
   */
  checkValidity() {
    return this.elementInternals.checkValidity();
  }
  /**
   * Handles the click events for the dropdown.
   *
   * @param e - the event object
   *
   * @public
   */
  clickHandler(t) {
    if (this.disabled)
      return;
    const e = t.target;
    if (this.focus(), (e === this.control || t.composedPath().includes(this.indicator)) && !this.isCombobox)
      return this.listbox.togglePopover(), !0;
    if (!this.open)
      return this.listbox.showPopover(), !0;
    if (mo(e)) {
      if (e.disabled)
        return;
      this.selectOption(this.enabledOptions.indexOf(e), !0), this.multiple || (this.isCombobox && (this.control.value = e.text, this.updateFreeformOption()), this.listbox.hidePopover());
    }
    return !0;
  }
  /**
   * Filters the options based on the input value.
   *
   * @param value - the input value to filter the options by
   * @param collection - the collection of options to filter
   * @returns the filtered options
   * @internal
   */
  filterOptions(t, e = this.enabledOptions) {
    return this.listCollator || (this.listCollator = new Intl.Collator(ka(this), { usage: "search", sensitivity: "base" })), e.filter((i) => this.listCollator.compare(i.text.substring(0, Math.min(i.text.length, t.length)), t) === 0);
  }
  /**
   * Focuses the control when the dropdown receives focus.
   *
   * @internal
   */
  focus(t) {
    this.disabled || this.control.focus(t);
  }
  /**
   * Toggles the listbox when the control element loses focus.
   *
   * @param e - the focus event
   * @internal
   */
  focusoutHandler(t) {
    const e = t.relatedTarget;
    return this.open && !this.contains(e) && this.listbox.togglePopover(), !0;
  }
  /**
   * Resets the form value to its initial value when the form is reset.
   *
   * @internal
   */
  formResetCallback() {
    this.enabledOptions.forEach((t, e) => {
      if (this.multiple) {
        t.selected = !!t.defaultSelected;
        return;
      }
      if (!t.defaultSelected) {
        t.selected = !1;
        return;
      }
      this.selectOption(e);
    }), this.setValidity();
  }
  /**
   * Ensures the active index is within bounds of the enabled options. Out-of-bounds indices are wrapped to the opposite
   * end of the range.
   *
   * @param index - the desired index
   * @param upperBound - the upper bound of the range
   * @returns the index in bounds
   * @internal
   */
  getEnabledIndexInBounds(t, e = this.enabledOptions.length || 0) {
    return e === 0 ? -1 : (t + e) % e;
  }
  /**
   * Handles the input events for the dropdown from the control element.
   *
   * @param e - the input event
   * @public
   */
  inputHandler(t) {
    this.open || this.listbox.showPopover(), this.updateFreeformOption();
    const e = this.control.value, i = this.enabledOptions.indexOf(this.filterOptions(e)[0] ?? null);
    return this.activeIndex = i, !0;
  }
  /**
   * Inserts the control element based on the dropdown type.
   *
   * @public
   * @remarks
   * This method can be overridden in derived classes to provide custom control elements, though this is not recommended.
   */
  insertControl() {
    if (!this._insertingControl) {
      if (this._insertingControl = !0, this.controlSlot?.assignedNodes().forEach((t) => this.removeChild(t)), this.type === zs.combobox) {
        Zg.render(this, this);
        return;
      }
      Jg.render(this, this), this._insertingControl = !1;
    }
  }
  /**
   * Handles printable character input by moving {@link Dropdown#activeIndex} to the next option whose label matches the
   * accumulated search string. When the string is a single character (or the same character repeated), matching
   * options are cycled through; otherwise the string is treated as a prefix match.
   *
   * @param char - the printable character that was pressed
   * @internal
   */
  handleSearchCharacter(t) {
    const e = this.searchString === t.repeat(this.searchString.length);
    this.searchString += t;
    let i = this.searchString.length > 1 ? this.filterOptions(this.searchString) : [], r = !1;
    if (!i.length && e && (i = this.filterOptions(t), r = !0), i.length) {
      const s = this.enabledOptions[this.activeIndex], n = i.indexOf(s), a = r ? i[this.getEnabledIndexInBounds(n + 1, i.length)] : n >= 0 ? s : i[0];
      this.activeIndex = this.enabledOptions.indexOf(a);
    }
    clearTimeout(this.searchTimeout), this.searchTimeout = setTimeout(() => {
      this.searchString = "", this.searchTimeout = void 0;
    }, this.searchTimeoutMs);
  }
  /**
   * Handles the keydown events for the dropdown.
   *
   * @param e - the keyboard event
   * @public
   */
  keydownHandler(t) {
    let e = 0;
    switch (t.key) {
      case "ArrowUp": {
        t.preventDefault(), e = -1;
        break;
      }
      case "ArrowDown": {
        t.preventDefault(), e = 1;
        break;
      }
      case " ":
      case "Enter":
      case "Tab": {
        if (t.key === " ") {
          if (this.isCombobox)
            break;
          t.preventDefault();
        }
        if (this.open) {
          if (this.selectOption(this.activeIndex, !0), this.multiple)
            break;
          return this.listbox.hidePopover(), t.key === "Tab";
        }
        this.listbox.showPopover();
        break;
      }
      case "Escape": {
        this.activeIndex = this.multiple ? 0 : this.selectedIndex, this.listbox.hidePopover();
        break;
      }
    }
    if (!e)
      return !this.isCombobox && t.key.length === 1 && t.key !== " " && !t.ctrlKey && !t.metaKey && !t.altKey && (this.open || this.listbox.showPopover(), this.handleSearchCharacter(t.key)), !0;
    if (!this.open) {
      this.listbox.showPopover();
      return;
    }
    let i = this.activeIndex;
    i += e;
    let r = this.getEnabledIndexInBounds(i);
    return r === 0 && this.freeformOption?.hidden && (r = this.getEnabledIndexInBounds(i + e)), this.activeIndex = r, !0;
  }
  /**
   * Prevents the default behavior of the mousedown event. This is necessary to prevent the input from losing focus
   * when the dropdown is open.
   *
   * @param e - the mouse event
   *
   * @internal
   */
  mousedownHandler(t) {
    if (!(this.disabled || t.target === this.control && !this.isCombobox))
      return !mo(t.target);
  }
  /**
   * Reports the validity of the element.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/reportValidity | `HTMLInputElement.reportValidity()`} method.
   */
  reportValidity() {
    return this.elementInternals.reportValidity();
  }
  /**
   * Selects an option by index.
   *
   * @param index - The index of the option to select.
   * @public
   */
  selectOption(t = this.selectedIndex, e = !1) {
    this.listbox.selectOption(t), this.control && (this.control.value = this.displayValue), this.setValidity(), this.updateFreeformOption(), e && this.$emit("change");
  }
  /**
   * Sets the validity of the element.
   *
   * @param flags - Validity flags to set.
   * @param message - Optional message to supply. If not provided, the element's `validationMessage` will be used.
   * @param anchor - Optional anchor to use for the validation message.
   *
   * @internal
   */
  setValidity(t, e, i) {
    if (!this.elementInternals)
      return;
    if (this.disabled || !this.required) {
      this.elementInternals.setValidity({});
      return;
    }
    const r = this.required && this.listbox.selectedOptions.length === 0;
    this.elementInternals.setValidity(
      { valueMissing: r, ...t },
      e ?? this.validationMessage,
      i ?? this.control
    );
  }
  /**
   * Handles the `slotchange` event for the dropdown.
   * Sets the `listbox` property when a valid listbox is assigned to the default slot.
   *
   * @param e - the slot change event
   * @internal
   */
  slotchangeHandler(t) {
    const e = t.target;
    Ti(this, () => {
      const i = e.assignedElements().find((r) => $a(r));
      i && (this.listbox = i);
    });
  }
  /**
   * Updates the freeform option with the provided value.
   *
   * @param value - the value to update the freeform option with
   * @internal
   */
  updateFreeformOption(t = this.control.value) {
    if (this.freeformOption) {
      if (t === "" || this.filterOptions(
        t,
        this.enabledOptions.filter((e) => !e.freeform)
      ).length) {
        this.freeformOption.value = "", this.freeformOption.selected = !1, this.freeformOption.hidden = !0;
        return;
      }
      this.freeformOption.value = t, this.freeformOption.hidden = !1;
    }
  }
  connectedCallback() {
    super.connectedCallback(), Z.enqueue(() => {
      this.insertControl();
    }), Ve(this);
  }
  disconnectedCallback() {
    To.AnchorPositionFallbackObserver?.disconnect(), this.debounceController?.abort(), this.searchTimeout && (clearTimeout(this.searchTimeout), this.searchTimeout = void 0, this.searchString = ""), super.disconnectedCallback();
  }
  /**
   * When anchor positioning isn't supported, an intersection observer is used to flip the listbox when it hits the
   * viewport bounds. One static observer is used for all dropdowns.
   *
   * @internal
   */
  anchorPositionFallback(t) {
    if (To.AnchorPositionFallbackObserver || (To.AnchorPositionFallbackObserver = new IntersectionObserver(
      (e) => {
        e.forEach(({ boundingClientRect: i, isIntersecting: r, target: s }) => {
          if ($a(s)) {
            if (i.bottom > window.innerHeight) {
              L(s.elementInternals, "flip-block", !0);
              return;
            }
            i.top < 0 && L(s.elementInternals, "flip-block", !1);
          }
        });
      },
      { threshold: 1 }
    )), t) {
      this.debounceController = new AbortController(), To.AnchorPositionFallbackObserver.observe(this.listbox), window.addEventListener("scroll", this.repositionListbox, {
        passive: !0,
        capture: !0,
        signal: this.debounceController.signal
      }), window.addEventListener("resize", this.repositionListbox, {
        passive: !0,
        signal: this.debounceController.signal
      }), this.repositionListbox();
      return;
    }
    To.AnchorPositionFallbackObserver.unobserve(this.listbox), this.debounceController?.abort(), this.frameId && (cancelAnimationFrame(this.frameId), this.frameId = void 0);
  }
};
mt.elementIdentity = "dropdown";
mt.formAssociated = !0;
_t([
  ie
], mt.prototype, "activeDescendant", 1);
_t([
  A
], mt.prototype, "activeIndex", 2);
_t([
  p({ attribute: "aria-labelledby", mode: "fromView" })
], mt.prototype, "ariaLabelledBy", 2);
_t([
  A
], mt.prototype, "control", 2);
_t([
  p({ mode: "boolean" })
], mt.prototype, "disabled", 2);
_t([
  ie
], mt.prototype, "displayValue", 1);
_t([
  p({ attribute: "id" })
], mt.prototype, "id", 2);
_t([
  A
], mt.prototype, "indicator", 2);
_t([
  A
], mt.prototype, "indicatorSlot", 2);
_t([
  p({ attribute: "value", mode: "fromView" })
], mt.prototype, "initialValue", 2);
_t([
  A
], mt.prototype, "listbox", 2);
_t([
  p({ mode: "boolean" })
], mt.prototype, "multiple", 2);
_t([
  p
], mt.prototype, "name", 2);
_t([
  A
], mt.prototype, "open", 2);
_t([
  p
], mt.prototype, "placeholder", 2);
_t([
  p({ mode: "boolean" })
], mt.prototype, "required", 2);
_t([
  p
], mt.prototype, "type", 2);
let am = mt;
class lm extends am {
}
lm.define(em);
const ne = {
  badInput: "bad-input",
  customError: "custom-error",
  patternMismatch: "pattern-mismatch",
  rangeOverflow: "range-overflow",
  rangeUnderflow: "range-underflow",
  stepMismatch: "step-mismatch",
  tooLong: "too-long",
  tooShort: "too-short",
  typeMismatch: "type-mismatch",
  valueMissing: "value-missing",
  valid: "valid"
}, dm = `${b.prefix}-field`, cm = S`${F("inline-grid")} :host{color:${Q};align-items:center;gap:0 ${St};justify-items:start;grid-template-areas:'label' 'input' 'message';row-gap:${Br}}:has([slot='message']){color:${Q};row-gap:${Pt}}:not(::slotted([slot='label'])){gap:0}:host([label-position='before']){grid-template-areas:'label input' 'label message'}:host([label-position='after']){gap:0;grid-template-areas:'input label' 'message message';grid-template-columns:auto 1fr}:host([label-position='after']) ::slotted([slot='input']){margin-inline-end:${St}}:host([label-position='below']){grid-template-areas:'input' 'label' 'message';justify-items:center}:host([label-position='below']) ::slotted([slot='label']){margin-block-start:${_p}}:host(${Hf}) ::slotted([slot='label'])::after{content:'*'/'';color:${gn};margin-inline-start:${Et}}::slotted([slot='input']){grid-area:input}::slotted([slot='message']){color:${yt};font-family:${I};font-size:${ct};font-weight:${ot};grid-area:message;line-height:${vt};margin-block-start:${Br}}:host(${Mf}:focus-within){border-radius:${D};outline:${Xt} solid ${Ft}}::slotted(label),::slotted([slot='label']){cursor:inherit;display:inline-flex;font-family:${I};font-size:${it};font-weight:${ot};grid-area:label;line-height:${ht};justify-self:stretch;user-select:none}:host([size='small']) ::slotted(label){font-size:${ct};line-height:${vt}}:host([size='large']) ::slotted(label){font-size:${Gt};line-height:${re}}:host([size='large']) ::slotted(label),:host([weight='semibold']) ::slotted(label){font-weight:${gt}}:host(${Wt}){cursor:default}::slotted([flag]){display:none}:host(${zf}) ::slotted([flag='${ne.badInput}']),:host(${Bf}) ::slotted([flag='${ne.customError}']),:host(${Pf}) ::slotted([flag='${ne.patternMismatch}']),:host(${Lf}) ::slotted([flag='${ne.rangeOverflow}']),:host(${Ff}) ::slotted([flag='${ne.rangeUnderflow}']),:host(${Of}) ::slotted([flag='${ne.stepMismatch}']),:host(${Rf}) ::slotted([flag='${ne.tooLong}']),:host(${Df}) ::slotted([flag='${ne.tooShort}']),:host(${Vf}) ::slotted([flag='${ne.typeMismatch}']),:host(${qf}) ::slotted([flag='${ne.valueMissing}']),:host(${Wf}) ::slotted([flag='${ne.valid}']){display:block}`, hm = C`<template @click=${(o, t) => o.clickHandler(t.event)} @change=${(o, t) => o.changeHandler(t.event)} @focusin=${(o, t) => o.focusinHandler(t.event)} @focusout=${(o, t) => o.focusoutHandler(t.event)}><slot name=label part=label ${xt("labelSlot")}></slot><slot name=input part=input ${xt("slottedInputs")}></slot><slot name=message part=message ${xt({ property: "messageSlot", filter: Bi("[flag]") })}></slot></template>`, um = {
  name: dm,
  registry: b.registry,
  shadowOptions: {
    delegatesFocus: !0
  },
  styles: cm,
  template: hm
};
var pm = Object.defineProperty, os = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && pm(t, e, r), r;
};
class Ui extends T {
  constructor() {
    super(), this.labelSlot = [], this.elementInternals = this.attachInternals(), this.elementInternals.role = "presentation";
  }
  /**
   * Gets the mutation observer for the slotted input, creating it if it doesn't exist.
   *
   * @internal
   */
  get slottedInputObserver() {
    return this._slottedInputObserver ?? (this._slottedInputObserver = new MutationObserver(() => {
      this.setStates();
    })), this._slottedInputObserver;
  }
  /**
   * Updates attributes on the slotted label elements.
   *
   * @param prev - the previous list of slotted label elements
   * @param next - the current list of slotted label elements
   */
  labelSlotChanged(t, e) {
    e && this.input && (this.setLabelProperties(), this.setStates());
  }
  /**
   * Adds or removes the `invalid` event listener based on the presence of slotted message elements.
   *
   * @param prev - the previous list of slotted message elements
   * @param next - the current list of slotted message elements
   * @internal
   */
  messageSlotChanged(t, e) {
    L(this.elementInternals, "has-message", !!e.length);
  }
  /**
   * Sets the `input` property to the first slotted input.
   *
   * @param prev - The previous collection of inputs.
   * @param next - The current collection of inputs.
   * @internal
   */
  slottedInputsChanged(t, e) {
    const i = e?.filter((r) => r.nodeType === Node.ELEMENT_NODE) ?? [];
    i?.length && (this.input = i?.[0]);
  }
  /**
   * Updates the field's states and label properties when the assigned input changes.
   *
   * @param prev - the previous input
   * @param next - the current input
   */
  inputChanged(t, e) {
    e && (this.setStates(), this.setLabelProperties(), this.slottedInputObserver.observe(e, {
      attributes: !0,
      attributeFilter: ["disabled", "required", "readonly"],
      subtree: !0
    }));
  }
  /**
   * Calls the `setStates` method when a `change` event is emitted from the slotted input.
   *
   * @param e - the event object
   * @internal
   */
  changeHandler(t) {
    return this.setStates(), this.setValidationStates(), !0;
  }
  /**
   * Redirects `click` events to the slotted input.
   *
   * @param e - the event object
   * @internal
   */
  clickHandler(t) {
    return this === t.target && this.input.click(), !0;
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("invalid", this.invalidHandler, { capture: !0 });
  }
  disconnectedCallback() {
    this.slottedInputObserver.disconnect(), this.removeEventListener("invalid", this.invalidHandler, { capture: !0 }), super.disconnectedCallback();
  }
  /**
   * Applies the `focus-visible` state to the element when the slotted input receives visible focus.
   *
   * @param e - the focus event
   * @internal
   */
  focusinHandler(t) {
    return this.matches(":focus-within:has(> :focus-visible)") && L(this.elementInternals, "focus-visible", !0), !0;
  }
  /**
   * Removes the `focus-visible` state from the field when a slotted input loses focus.
   *
   * @param e - the focus event
   * @internal
   */
  focusoutHandler(t) {
    return L(this.elementInternals, "focus-visible", !1), !0;
  }
  /**
   * Toggles validity state flags on the element when the slotted input emits an `invalid` event (if slotted validation messages are present).
   *
   * @param e - the event object
   * @internal
   */
  invalidHandler(t) {
    this.messageSlot.length && t.preventDefault(), this.setValidationStates();
  }
  /**
   * Sets ARIA and form-related attributes on slotted label elements.
   *
   * @internal
   */
  async setLabelProperties() {
    const t = await this.getLabelableInput();
    t && (t.id || (t.id = ze("input")), this.labelSlot?.forEach((e) => {
      e instanceof HTMLLabelElement && (e.htmlFor || (e.htmlFor = t.id), e.id || (e.id = `${t.id}--label`), t.setAttribute("aria-labelledby", e.id));
    }));
  }
  getLabelableInput() {
    return new Promise((t) => {
      if (!this.input)
        return t(null);
      if (this.input.constructor.elementIdentity !== "dropdown")
        return t(this.input);
      if (this.input.control)
        return t(this.input.control);
      new MutationObserver((e, i) => {
        this.input.control && (t(this.input.control), i.disconnect());
      }).observe(this.input, {
        childList: !0
      });
    });
  }
  /**
   * Toggles the field's states based on the slotted input.
   *
   * @internal
   */
  setStates() {
    this.elementInternals && this.input && (L(this.elementInternals, "disabled", !!this.input.disabled), L(this.elementInternals, "readonly", !!this.input.readOnly), L(this.elementInternals, "required", !!this.input.required), L(this.elementInternals, "checked", !!this.input.checked));
  }
  setValidationStates() {
    if (this.input?.validity)
      for (const [t, e] of Object.entries(ne))
        L(this.elementInternals, e, this.input.validity[t]);
  }
}
os([
  A
], Ui.prototype, "labelSlot");
os([
  A
], Ui.prototype, "messageSlot");
os([
  A
], Ui.prototype, "slottedInputs");
os([
  A
], Ui.prototype, "input");
class fm extends Ui {
}
fm.define(um);
const gm = `${b.prefix}-image`, mm = S`:host{contain:content}:host ::slotted(img){box-sizing:border-box;min-height:8px;min-width:8px;display:inline-block}:host([block]) ::slotted(img){width:100%;height:auto}:host([bordered]) ::slotted(img){border:${U} solid ${Ii}}:host([fit='none']) ::slotted(img){object-fit:none;object-position:top left;height:100%;width:100%}:host([fit='center']) ::slotted(img){object-fit:none;object-position:center;height:100%;width:100%}:host([fit='contain']) ::slotted(img){object-fit:contain;object-position:center;height:100%;width:100%}:host([fit='cover']) ::slotted(img){object-fit:cover;object-position:center;height:100%;width:100%}:host([shadow]) ::slotted(img){box-shadow:${Zr}}:host([shape='circular']) ::slotted(img){border-radius:${Ut}}:host([shape='rounded']) ::slotted(img){border-radius:${D}}`, bm = C`<slot></slot>`, vm = {
  name: gm,
  registry: b.registry,
  styles: mm,
  template: bm
};
class xm extends T {
}
xm.define(vm);
const ym = `${b.prefix}-label`, $m = S`${F("inline-flex")} :host{color:${Q};cursor:pointer;font-family:${I};font-size:${it};font-weight:${ot};line-height:${ht};user-select:none}.asterisk{color:${gn};margin-inline-start:${Et}}:host([size='small']){font-size:${ct};line-height:${vt}}:host([size='large']){font-size:${Gt};line-height:${re}}:host(:is([size='large'],[weight='semibold'])){font-weight:${gt}}:host([disabled]),:host([disabled]) .asterisk{color:${et}}`;
function km() {
  return C`<slot></slot><span part=asterisk class=asterisk aria-hidden=true ?hidden=${(o) => !o.required}>*</span>`;
}
const wm = km(), Sm = {
  name: ym,
  registry: b.registry,
  styles: $m,
  template: wm
};
var _m = Object.defineProperty, Am = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && _m(t, e, r), r;
};
class gd extends T {
  constructor() {
    super(...arguments), this.required = !1;
  }
}
Am([
  p({ mode: "boolean" })
], gd.prototype, "required");
gd.define(Sm);
const Cm = `${b.prefix}-link`, zm = S`${F("inline")} :host{position:relative;box-sizing:border-box;background-color:transparent;color:${Ph};cursor:pointer;font-family:${I};font-size:${it};font-weight:${ot};overflow:inherit;text-align:start;text-decoration:none;text-decoration-thickness:${U};text-overflow:inherit;user-select:text}:host(:hover){outline:none;text-decoration-line:underline}@media (hover:hover){:host(:hover){color:${Th}}:host(:active){color:${Lh}}:host([appearance='subtle']:hover){color:${Hh}}:host([appearance='subtle']:active){color:${Oh}}}:host([appearance='subtle']){color:${Fh}}:host-context(:is(h1,h2,h3,h4,h5,h6,p,fluent-text)),:host([inline]){font:inherit;text-decoration:underline}:host(:focus-visible),:host-context(:is(h1,h2,h3,h4,h5,h6,p,fluent-text)):focus-visible,:host([inline]:focus-visible){outline-style:none;text-decoration-line:underline;text-decoration-style:double;text-decoration-color:${Ft}}:host(:not([href])){color:inherit;text-decoration:none}::slotted(a){position:absolute;inset:0}@media (forced-colors:active){:host{color:LinkText}}`;
function Bm() {
  return C`<template @click=${(o, t) => o.clickHandler(t.event)} @keydown=${(o, t) => o.keydownHandler(t.event)}><slot></slot></template>`;
}
const Em = Bm(), Nm = {
  name: Cm,
  registry: b.registry,
  styles: zm,
  template: Em
};
class Mm extends Te {
}
Mm.define(Nm);
const Im = S`${F("inline-flex")} :host{background-color:${G};border-radius:${D};border:${U} solid ${bt};box-shadow:${vn};box-sizing:border-box;flex-direction:column;margin:0;min-inline-size:160px;padding:${Et};row-gap:${dt};width:auto}:host([popover]){inset:unset;overflow:auto}@supports (anchor-name:--anchor){:host([popover]){position:fixed;max-block-size:var(--listbox-max-height,calc(50vh - anchor-size(self-block)));min-inline-size:anchor-size(inline);inset-block-start:anchor(outside);inset-inline-start:anchor(inside);position-try-fallbacks:flip-block,flip-inline,flip-inline flip-block}}@supports not (anchor-name:--anchor){:host([popover]){margin-block-start:var(--margin-offset,0);max-block-size:var(--listbox-max-height,50vh);position:absolute}:host([popover]${Nf}){margin-block-start:revert;translate:0 -100%}}`;
function Pm() {
  return C`<template @beforetoggle=${(o, t) => o.beforetoggleHandler(t.event)} @click=${(o, t) => o.clickHandler(t.event)}><slot ${J("defaultSlot")} @slotchange=${(o, t) => o.slotchangeHandler(t.event)}></slot></template>`;
}
const Tm = Pm(), Lm = {
  name: om,
  registry: b.registry,
  styles: Im,
  template: Tm
};
var Fm = Object.defineProperty, Gi = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Fm(t, e, r), r;
};
class Qo extends T {
  constructor() {
    super(), this.elementInternals = this.attachInternals(), this.elementInternals.role = "listbox";
  }
  /**
   * Calls the `slotchangeHandler` when the `defaultSlot` element is assigned
   * via the `ref` directive in the template.
   *
   * @internal
   */
  defaultSlotChanged() {
    this.slotchangeHandler();
  }
  /**
   * Updates the multiple selection state of the listbox and its options.
   *
   * @param prev - the previous multiple value
   * @param next - the current multiple value
   */
  multipleChanged(t, e) {
    this.elementInternals.ariaMultiSelectable = e ? "true" : "false", L(this.elementInternals, "multiple", e), Z.enqueue(() => {
      this.options.forEach((i) => {
        i.multiple = !!e;
      });
    });
  }
  /**
   * Updates the enabled options collection when properties on the child options change.
   *
   * @param prev - the previous options
   * @param next - the current options
   *
   * @internal
   */
  optionsChanged(t, e) {
    e?.forEach((i, r) => {
      i.elementInternals.ariaPosInSet = `${r + 1}`, i.elementInternals.ariaSetSize = `${e.length}`;
    });
  }
  /**
   * Handles the `beforetoggle` event on the listbox.
   *
   * @param e - the toggle event
   * @returns true to allow the default popover behavior, undefined to prevent it
   * @internal
   */
  beforetoggleHandler(t) {
    if (!this.dropdown)
      return !0;
    if (this.dropdown.disabled) {
      this.dropdown.open = !1;
      return;
    }
    return this.dropdown.open = t.newState === "open", !0;
  }
  /**
   * The collection of child options that are not disabled.
   *
   * @internal
   */
  get enabledOptions() {
    return this.options?.filter((t) => !t.disabled) ?? Array.from(this.querySelectorAll("*")).filter((t) => mo(t) && !t.disabled) ?? [];
  }
  /**
   * The collection of child options that are selected.
   *
   * @public
   */
  get selectedOptions() {
    return this.options?.filter((t) => t.selected) ?? [];
  }
  /**
   * Sets the `selected` state on a target option when clicked.
   *
   * @param e - The pointer event
   * @public
   */
  clickHandler(t) {
    if (this.dropdown)
      return !0;
    const e = t.target;
    return mo(e) && this.selectOption(this.enabledOptions.indexOf(e)), !0;
  }
  connectedCallback() {
    super.connectedCallback(), Ti(
      this,
      () => {
        this.id = this.id || ze("listbox-");
      },
      { shallow: !0 }
    );
  }
  /**
   * Handles observable subscriptions for the listbox.
   *
   * @param source - The source of the observed change
   * @param propertyName - The name of the property that changed
   *
   * @internal
   */
  handleChange(t, e) {
    if (e === "multiple") {
      this.multiple = t.multiple;
      return;
    }
  }
  /**
   * Selects an option by index.
   *
   * @param index - The index of the option to select.
   * @public
   */
  selectOption(t = this.selectedIndex) {
    let e = this.selectedIndex;
    if (!this.multiple)
      this.enabledOptions.forEach((i, r) => {
        const s = r === t;
        i.selected = s, s && (e = r);
      });
    else {
      const i = this.enabledOptions[t];
      i && (i.selected = !i.selected), e = t;
    }
    this.selectedIndex = e;
  }
  /**
   * Handles the `slotchange` event for the default slot.
   * Sets the `options` property to the list of slotted options.
   *
   * @param e - The slotchange event
   * @public
   */
  slotchangeHandler(t) {
    Ti(this, () => {
      if (this.defaultSlot) {
        const e = this.defaultSlot.assignedElements().filter((i) => mo(i));
        this.options = e;
      }
    });
  }
}
Gi([
  A
], Qo.prototype, "defaultSlot");
Gi([
  A
], Qo.prototype, "multiple");
Gi([
  A
], Qo.prototype, "options");
Gi([
  A
], Qo.prototype, "selectedIndex");
Gi([
  A
], Qo.prototype, "dropdown");
Qo.define(Lm);
const Hm = `${b.prefix}-menu-button`, Om = ts, Rm = _n({
  end: C.partial(
    /* html */
    '<svg slot=end fill=currentColor aria-hidden=true width=1em height=1em viewBox="0 0 20 20" xmlns=http://www.w3.org/2000/svg><path d="M15.85 7.65c.2.2.2.5 0 .7l-5.46 5.49a.55.55 0 0 1-.78 0L4.15 8.35a.5.5 0 1 1 .7-.7L10 12.8l5.15-5.16c.2-.2.5-.2.7 0Z" fill=currentColor></path></svg>'
  )
}), Dm = {
  name: Hm,
  registry: b.registry,
  styles: Om,
  template: Rm
};
class Vm extends qi {
}
Vm.define(Dm);
const zt = {
  /**
   * The menu item has a "menuitem" role
   */
  menuitem: "menuitem",
  /**
   * The menu item has a "menuitemcheckbox" role
   */
  menuitemcheckbox: "menuitemcheckbox",
  /**
   * The menu item has a "menuitemradio" role
   */
  menuitemradio: "menuitemradio"
};
zt.menuitem + "", zt.menuitemcheckbox + "", zt.menuitemradio + "";
function jm(o, t = "-menu-item") {
  return o?.nodeType !== Node.ELEMENT_NODE ? !1 : o.tagName.toLowerCase().endsWith(t);
}
const Wm = `${b.prefix}-menu-item`, qm = S`${F("flex")} :host{align-items:center;background:${G};border-radius:${D};box-sizing:border-box;color:${be};cursor:pointer;font:${ot} ${it}/${ht} ${I};gap:4px;min-block-size:32px;overflow:visible;padding-inline:10px}@supports (grid-template-columns:subgrid){:host{display:grid;gap:0;grid-template-columns:subgrid;padding-inline:unset}}:host(:hover){background:${jr};color:${Uo}}:host(:active){background-color:${fl};color:${Go}}:host(:active) ::slotted([slot='start']){color:${Dh}}:host(${Wt}){background-color:${to};color:${et}}:host(${Wt}) ::slotted([slot='start']),:host(${Wt}) ::slotted([slot='end']){color:${et}}:host(:focus-visible){border-radius:${D};outline:2px solid ${Ft}}:host(:not([role='menuitemcheckbox']):not([role='menuitemradio'])) .indicator,:host(:not([role='menuitemcheckbox']):not([role='menuitemradio'])) ::slotted([slot='indicator']),:host(:not(${xa})) .submenu-glyph,:host(:not(${xa})) ::slotted([slot='submenu-glyph']){display:none}:host(:not(${P})) .indicator,:host(:not(${P})) ::slotted([slot='indicator']){visibility:hidden}.indicator,::slotted([slot='indicator']),::slotted([slot='start']),::slotted([slot='end']),.submenu-glyph,::slotted([slot='submenu-glyph']){margin-inline:${dt}}::slotted([slot='end']){color:${yt};font:${ot} ${ct}/${vt} ${I};white-space:nowrap}.indicator,::slotted([slot='indicator']){grid-column:2/span 1;width:20px}::slotted([slot='start']){display:inline-flex;grid-column:3/span 1}.content{flex-grow:1;grid-column:4/span 1;padding:0 2px;white-space:nowrap}::slotted([slot='end']){grid-column:5/span 1;justify-self:end}.submenu-glyph,::slotted([slot='submenu-glyph']){grid-column:6/span 1;justify-self:end}@layer popover{:host{anchor-name:--menu-trigger;position:relative}@position-try --inline-inside{inset-inline-start:unset;inset-inline-end:anchor(inside)}::slotted([popover]){margin:0;max-block-size:var(--menu-max-height,auto);position:fixed;position-anchor:--menu-trigger;inset:unset;inset-block-start:anchor(inside);inset-inline-start:anchor(outside);position-try-fallbacks:--inline-inside,flip-block,flip-block --inline-inside;z-index:1}::slotted([popover]:not(:popover-open)){display:none}@supports not (anchor-name:--menu-trigger){::slotted([popover]){align-self:start}}}@media (forced-colors:active){:host(${Wt}),:host(${Wt}) ::slotted([slot='start']),:host(${Wt}) ::slotted([slot='end']){color:GrayText}}`, Xm = C.partial(
  '<svg class=indicator fill=currentColor aria-hidden=true width=16 height=16 viewBox="0 0 16 16" xmlns=http://www.w3.org/2000/svg><path d="M14.05 3.49c.28.3.27.77-.04 1.06l-7.93 7.47A.85.85 0 014.9 12L2.22 9.28a.75.75 0 111.06-1.06l2.24 2.27 7.47-7.04a.75.75 0 011.06.04z" fill=currentColor></path></svg>'
), Um = C.partial(
  '<svg class=submenu-glyph fill=currentColor aria-hidden=true width=16 height=16 viewBox="0 0 16 16" xmlns=http://www.w3.org/2000/svg><path d="M5.74 3.2a.75.75 0 00-.04 1.06L9.23 8 5.7 11.74a.75.75 0 101.1 1.02l4-4.25a.75.75 0 000-1.02l-4-4.25a.75.75 0 00-1.06-.04z" fill=currentColor></path></svg>'
);
function Gm(o = {}) {
  return C`<template @keydown=${(t, e) => t.handleMenuItemKeyDown(e.event)} @click=${(t, e) => t.handleMenuItemClick(e.event)} @mouseover=${(t, e) => t.handleMouseOver(e.event)} @mouseout=${(t, e) => t.handleMouseOut(e.event)} @toggle=${(t, e) => t.handleToggle(e.event)}><slot name=indicator>${Yt(o.indicator)}</slot>${Pe(o)}<div part=content class=content><slot></slot></div>${oo(o)}<slot name=submenu-glyph>${Yt(o.submenuGlyph)}</slot><slot name=submenu ${xt({ property: "slottedSubmenu" })}></slot></template>`;
}
const Ym = Gm({
  indicator: Xm,
  submenuGlyph: Um
}), Km = {
  name: Wm,
  registry: b.registry,
  styles: qm,
  template: Ym
};
var Zm = Object.defineProperty, ti = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Zm(t, e, r), r;
};
class je extends T {
  constructor() {
    super(...arguments), this.elementInternals = this.attachInternals(), this.role = zt.menuitem, this.checked = !1, this.handleMenuItemKeyDown = (t) => {
      if (t.defaultPrevented)
        return !1;
      switch (t.key) {
        case "Enter":
        case " ":
          return this.invoke(), !1;
        case "ArrowRight":
          return this.disabled || (this.submenu?.togglePopover(!0), this.submenu?.focus()), !1;
        case "ArrowLeft":
          return this.parentElement?.hasAttribute("popover") && (this.parentElement.togglePopover(!1), this.parentElement.parentElement?.focus()), !1;
      }
      return !0;
    }, this.handleMenuItemClick = (t) => (t.defaultPrevented || this.disabled || this.invoke(), !1), this.handleMouseOver = (t) => (this.disabled || this.submenu?.togglePopover(!0), !1), this.handleMouseOut = (t) => (this.contains(document.activeElement) || this.submenu?.togglePopover(!1), !1), this.handleToggle = (t) => {
      t instanceof ToggleEvent && (t.newState === "open" && (this.elementInternals.ariaExpanded = "true", this.setSubmenuPosition()), t.newState === "closed" && (this.elementInternals.ariaExpanded = "false"), this.submenu?.setAttribute("focusgroup", t.newState === "open" ? "menu" : "none"));
    }, this.handleSubmenuFocusOut = (t) => {
      t.relatedTarget && this.submenu?.contains(t.relatedTarget) || this.submenu?.togglePopover(!1);
    }, this.invoke = () => {
      if (!this.disabled)
        switch (this.role) {
          case zt.menuitemcheckbox:
            this.checked = !this.checked;
            break;
          case zt.menuitem:
            if (this.submenu) {
              this.submenu.togglePopover(!0), this.submenu.focus();
              break;
            }
            this.$emit("change");
            break;
          case zt.menuitemradio:
            this.checked || (this.checked = !0);
            break;
        }
    }, this.setSubmenuPosition = () => {
      if (!CSS.supports("anchor-name", "--anchor") && this.submenu) {
        const t = this.getBoundingClientRect(), e = this.submenu.getBoundingClientRect(), i = getComputedStyle(this).direction === "ltr" ? "right" : "left";
        if (t.width + e.width > window.innerWidth * 0.75) {
          this.submenu.style.translate = "0 -100%";
          return;
        }
        if (t[i] + e.width > window.innerWidth) {
          this.submenu.style.translate = "-100% 0";
          return;
        }
        this.submenu.style.translate = `${t.width - 8}px 0`;
      }
    };
  }
  /**
   * Handles changes to disabled attribute custom states and element internals
   * @param prev - the previous state
   * @param next - the next state
   */
  disabledChanged(t, e) {
    this.elementInternals.ariaDisabled = e ? `${e}` : null, L(this.elementInternals, "disabled", e);
  }
  /**
   * Handles changes to role attribute element internals properties
   * @param prev - the previous state
   * @param next - the next state
   */
  roleChanged(t, e) {
    this.elementInternals.role = e ?? zt.menuitem;
  }
  /**
   * Handles changes to checked attribute custom states and element internals
   * @param prev - the previous state
   * @param next - the next state
   */
  checkedChanged(t, e) {
    const i = this.role !== zt.menuitem;
    this.elementInternals.ariaChecked = i ? `${!!e}` : null, L(this.elementInternals, "checked", i ? e : !1), this.$fastController.isConnected && this.$emit("change", e, { bubbles: !0 });
  }
  /**
   * Sets the submenu and updates its position.
   *
   * @internal
   */
  slottedSubmenuChanged(t, e) {
    this.submenu?.removeEventListener("toggle", this.handleToggle), this.submenu?.removeEventListener("focusout", this.handleSubmenuFocusOut), e.length ? (this.submenu = e[0], this.submenu.toggleAttribute("popover", !0), this.submenu.setAttribute("focusgroup", "none"), this.submenu.addEventListener("toggle", this.handleToggle), this.submenu.addEventListener("focusout", this.handleSubmenuFocusOut), this.elementInternals.ariaHasPopup = "menu", L(this.elementInternals, "submenu", !0)) : (this.elementInternals.ariaHasPopup = null, L(this.elementInternals, "submenu", !1));
  }
  connectedCallback() {
    super.connectedCallback(), this.hasAttribute("tabindex") || (this.tabIndex = 0), this.elementInternals.role = this.role ?? zt.menuitem, this.elementInternals.ariaChecked = this.role !== zt.menuitem ? `${!!this.checked}` : null, Ve(this);
  }
}
ti([
  p({ mode: "boolean" })
], je.prototype, "disabled");
ti([
  p
], je.prototype, "role");
ti([
  p({ mode: "boolean" })
], je.prototype, "checked");
ti([
  p({ mode: "boolean" })
], je.prototype, "hidden");
ti([
  A
], je.prototype, "slottedSubmenu");
ti([
  A
], je.prototype, "submenu");
io(je, eo);
je.define(Km);
const Jm = `${b.prefix}-menu-list`, Qm = S`${F("grid")} :host{contain:layout style;block-size:auto;max-inline-size:300px;min-inline-size:160px;inline-size:auto;background-color:${G};border:1px solid ${bt};border-radius:${D};box-shadow:${vn};grid-template-columns:10px max-content max-content minmax(0,1fr) max-content max-content 10px;gap:2px 0;padding:4px}::slotted(*){grid-column:1/-1}`;
function tb() {
  return C`<template><slot ${xt("items")}></slot></template>`;
}
const eb = tb(), ob = {
  name: Jm,
  registry: b.registry,
  styles: Qm,
  template: eb
};
var ci = {
  AUTHOR_TABINDEX: "data-fg-ati"
}, Bs = {
  NONE: "none"
};
function Es(o, t) {
  return o.contains(t);
}
function ib() {
  return "focusgroup" in (globalThis?.HTMLElement?.prototype ?? {}) || "focusGroup" in (globalThis?.HTMLElement?.prototype ?? {});
}
function rb(o, t, e) {
  const i = "forward", r = "backward", s = "block", n = "inline";
  if (sb(o.composedPath()[0])) return o.key === "Tab" ? o.shiftKey ? r : i : null;
  if (o.shiftKey || o.ctrlKey || o.metaKey) return null;
  const { writingMode: a, direction: d } = window.getComputedStyle(t), c = !a.startsWith("horizontal-"), l = d === "rtl", h = c ? s : n, y = c ? n : s, g = c ? a.endsWith("-rl") !== l : l, w = c && l, N = {
    ArrowUp: {
      axis: y,
      dir: w ? i : r
    },
    ArrowDown: {
      axis: y,
      dir: w ? r : i
    },
    ArrowLeft: {
      axis: h,
      dir: g ? i : r
    },
    ArrowRight: {
      axis: h,
      dir: g ? r : i
    },
    Home: { dir: "start" },
    End: { dir: "end" }
  }[o.key];
  return !N || e && N.axis && N.axis !== e ? null : N.dir;
}
function sb(o) {
  return o?.nodeType === Node.ELEMENT_NODE && ([
    "INPUT",
    "TEXTAREA",
    "SELECT"
  ].includes(o.nodeName) && !["checkbox", "radio"].includes(o.getAttribute("type")) || o.isContentEditable || ["AUDIO", "VIDEO"].includes(o.nodeName) && o.hasAttribute("controls") || ["IFRAME", "OBJECT"].includes(o.nodeName));
}
globalThis.__FOCUSGROUP_POLYFILL__ ?? (globalThis.__FOCUSGROUP_POLYFILL__ = {
  o: /* @__PURE__ */ new Set(),
  b: !1
});
var nb = globalThis.__FOCUSGROUP_POLYFILL__, ab = nb.o;
function Ns() {
  for (const o of ab) o.takeRecords();
}
var ft, q, Ke, Fi, Fo, bo, ae, Ct, Re, vo, Hi, Ho, Oo, j, Us, Gs, Ys, md, bd, vd, Ks, po, Zs, Oa, is = (Oa = class {
  /**
  * @param {HTMLElement!} owner - The focus group owner element.
  * @param {FocusGroupItemCollection} items - The items collection providing
  *     item discovery and queries.
  * @param {FocusGroupOptions} [options]
  */
  constructor(o, t, e = {}) {
    It(this, j);
    /**
    * The focus group owner element.
    * @type {HTMLElement!}
    */
    It(this, ft);
    /**
    * The items collection — exposes the focus group's items and answers
    * queries about them. Reconciliation is triggered externally via
    * `FocusGroup#update()`.
    * @type {FocusGroupItemCollection}
    */
    It(this, q);
    /**
    * The focus group behavior.
    * @type {BehaviorToken!}
    */
    It(this, Ke, Bs.NONE);
    /**
    * The focus group navigation axis limitation.
    * @type {("inline" | "block" | undefined)}
    */
    It(this, Fi);
    /**
    * Whether the focus group wraps. Defaults to `false`.
    * @type {boolean}
    */
    It(this, Fo, !1);
    /**
    * Whether the focus group remembers the previously focused element.
    * Defaults to `true`.
    * @type {boolean}
    */
    It(this, bo, !0);
    /**
    * The focus group start element (initial tab stop after decoration).
    * @type {HTMLElement}
    */
    It(this, ae);
    /**
    * The current item — the most recently focused item within the group.
    * Serves as the keyboard-navigation cursor while focus is inside, and (in
    * memory mode) as the tab stop to restore on re-entry. Updated by
    * `#handleFocusin`, plus directly by `#handleKeydown` for shadow-internal
    * navigation (where focus events don't cross the shadow boundary).
    * Cleared in nomemory mode on focusout and when validation fails after
    * re-decoration.
    * @type {HTMLElement|null}
    */
    It(this, Ct, null);
    /**
    * Whether the owner currently has `tabindex=0` set as a Tab-entry proxy so
    * sequential focus navigation can reach a tab stop inside a shadow root.
    * @type {boolean}
    */
    It(this, Re, !1);
    /**
    * The owner's original `tabindex` attribute value (or `null` if it had no
    * `tabindex`), saved before the polyfill sets `tabindex=0` for proxy duty.
    * @type {string|null}
    */
    It(this, vo, null);
    /**
    * The abort controller for when `disconnect()` is called.
    * @type {AbortController}
    */
    It(this, Hi, new AbortController());
    /**
    * Optional owner-decoration hook injected via `options.decorateOwner`.
    * Called with `(owner, behavior)` on decoration and `(owner, null)` on
    * undecoration. When absent, no owner decoration happens.
    * @type {((element: HTMLElement, behavior: BehaviorToken|null) => void) | undefined}
    */
    It(this, Ho);
    /**
    * Optional item-decoration hook injected via `options.decorateItem`.
    * Called with `(item, behavior)` on decoration and `(item, null)` on
    * undecoration. When absent, no item decoration happens.
    * @type {((element: HTMLElement, behavior: BehaviorToken|null) => void) | undefined}
    */
    It(this, Oo);
    var r;
    if (ib() || !o) return;
    lt(this, ft, o), lt(this, q, t), lt(this, Ho, e.decorateOwner), lt(this, Oo, e.decorateItem), pt(this, j, Us).call(this, e.definition), (r = $(this, Ho)) == null || r.call(this, $(this, ft), $(this, Ke)), pt(this, j, Gs).call(this);
    const i = { signal: $(this, Hi).signal };
    $(this, ft).addEventListener("keydown", pt(this, j, md).bind(this), i), $(this, ft).addEventListener("focusin", pt(this, j, bd).bind(this), i), $(this, ft).addEventListener("focusout", pt(this, j, vd).bind(this), i);
  }
  /**
  * Tears down the focus group: disables the owner proxy, removes all event
  * listeners (via the abort signal), then disconnects the items collection
  * if it supports it.
  *
  * Ordering matters: owner-proxy teardown can trigger `flushAllObservers()`,
  * which expects the items' observer to still be in the global registry.
  * The items' own `disconnect()` is therefore called last.
  *
  * NOTE: This method does not undecorate the elements. Call it only after
  * the focusgroup owner has been removed from the DOM.
  */
  disconnect() {
    pt(this, j, po).call(this), $(this, Hi).abort(), $(this, q)?.disconnect?.(), lt(this, ft, null);
  }
  /**
  * Reconciles decoration state in response to relevant changes. Call this
  * whenever the focus group should refresh — e.g. items were added or
  * removed, the owner's `focusgroup` attribute changed, or an author set
  * `tabindex` on a decorated item.
  *
  * The polyfill's default `TreeWalkerItemCollection` calls this from a
  * `MutationObserver`. App-supplied collections (or app code that knows
  * when its model changed) can call it directly.
  *
  * @param {FocusGroupUpdateInfo} [info]
  */
  update(o = {}) {
    var t;
    if ($(this, ft)) {
      if (o.definition !== void 0 && (pt(this, j, Us).call(this, o.definition), (t = $(this, Ho)) == null || t.call(this, $(this, ft), $(this, Ke))), o.authorTabindexChanges) for (const e of o.authorTabindexChanges) e.setAttribute(ci.AUTHOR_TABINDEX, e.getAttribute("tabindex") ?? "none");
      pt(this, j, Ys).call(this), pt(this, j, Gs).call(this);
    }
  }
}, ft = new WeakMap(), q = new WeakMap(), Ke = new WeakMap(), Fi = new WeakMap(), Fo = new WeakMap(), bo = new WeakMap(), ae = new WeakMap(), Ct = new WeakMap(), Re = new WeakMap(), vo = new WeakMap(), Hi = new WeakMap(), Ho = new WeakMap(), Oo = new WeakMap(), j = new WeakSet(), /** @param {FocusGroupDefinition} [def] */
Us = function(o) {
  lt(this, Ke, o?.behavior ?? Bs.NONE), lt(this, Fo, o?.wrap ?? !1), lt(this, Fi, o?.axis), lt(this, bo, o?.memory ?? !0), $(this, bo) || lt(this, Ct, null);
}, Gs = function() {
  var t;
  if ($(this, Ke) === Bs.NONE) {
    pt(this, j, Ys).call(this);
    return;
  }
  $(this, q).decorate?.();
  for (const { element: e, segmentBoundary: i } of $(this, q).items())
    (t = $(this, Oo)) == null || t.call(this, e, $(this, Ke)), e.setAttribute(ci.AUTHOR_TABINDEX, e.getAttribute("tabindex") ?? "none"), e.tabIndex = i ? 0 : -1;
  (!$(this, Ct)?.isConnected || !($(this, q).isItem?.($(this, Ct)) ?? $(this, q).contains($(this, Ct)))) && lt(this, Ct, null);
  const o = $(this, Ct) ?? $(this, q).start ?? $(this, q).first?.() ?? null;
  o && (o.tabIndex = 0, lt(this, ae, o), pt(this, j, po).call(this), pt(this, j, Ks).call(this, o)), $(this, q).flush?.();
}, Ys = function() {
  var t;
  pt(this, j, po).call(this);
  let o = !1;
  for (const { element: e } of $(this, q).items()) {
    o = !0, (t = $(this, Oo)) == null || t.call(this, e, null);
    const i = e.getAttribute(ci.AUTHOR_TABINDEX);
    i && (i === "none" ? e.removeAttribute("tabindex") : e.setAttribute("tabindex", i), e.removeAttribute(ci.AUTHOR_TABINDEX));
  }
  $(this, q).undecorate?.(), o && $(this, q).flush?.();
}, /** @param {KeyboardEvent} evt */
md = function(o) {
  const t = o.composedPath()[0];
  if (o.defaultPrevented || t === $(this, ft) || !$(this, q).contains(t)) return;
  let e;
  switch (rb(o, t, $(this, Fi))) {
    case "start":
      e = $(this, q).first();
      break;
    case "end":
      e = $(this, q).last();
      break;
    case "forward":
      e = $(this, q).next(t), !e && $(this, Fo) && (e = $(this, q).first());
      break;
    case "backward":
      e = $(this, q).previous(t), !e && $(this, Fo) && (e = $(this, q).last());
      break;
  }
  e && e !== t && (pt(this, j, Zs).call(this, t, e, !0), lt(this, Ct, e), o.preventDefault());
}, /** @param {FocusEvent} evt */
bd = function(o) {
  const t = o.composedPath()[0];
  if (t === $(this, ft) && $(this, Re) && (!o.relatedTarget || !Es($(this, ft), o.relatedTarget))) {
    const i = $(this, Ct) || $(this, ae);
    pt(this, j, po).call(this), i && i.focus(), o.stopPropagation();
    return;
  }
  if (!$(this, q).contains(t)) return;
  $(this, Re) && pt(this, j, po).call(this);
  const e = $(this, Ct);
  if (lt(this, Ct, t), e !== t && t.tabIndex < 0) {
    const i = e ?? $(this, ae);
    i && pt(this, j, Zs).call(this, i, t);
  }
}, /** @param {FocusEvent} evt */
vd = function(o) {
  if (!o.relatedTarget || !Es($(this, ft), o.relatedTarget)) {
    const i = $(this, bo) ? $(this, Ct) || $(this, ae) : $(this, ae);
    i && pt(this, j, Ks).call(this, i);
  }
  if (o.relatedTarget && Es($(this, ft), o.relatedTarget) || $(this, bo) || !$(this, ae)) return;
  const t = $(this, Ct);
  lt(this, Ct, null);
  const e = $(this, q).start ?? $(this, q).first?.() ?? null;
  if (t !== $(this, ae) || e !== $(this, ae)) {
    for (const { element: i, segmentBoundary: r } of $(this, q).items()) i.tabIndex = r ? 0 : -1;
    e && (e.tabIndex = 0, lt(this, ae, e)), $(this, q).flush?.();
  }
}, /**
* If the tab stop is inside a shadow DOM, sets `tabindex=0` on the
* focusgroup owner so the browser's Tab navigation can land on it, at
* which point `#handleFocusin` will redirect focus to the real tab stop.
* @param {HTMLElement} tabStop - The actual focusable tab stop element.
*/
Ks = function(o) {
  const t = (o.assignedSlot ?? o).getRootNode(), e = t instanceof ShadowRoot && t.host.hasAttribute(ci.AUTHOR_TABINDEX);
  $(this, Re) || !e || (lt(this, vo, $(this, ft).getAttribute("tabindex")), $(this, ft).tabIndex = 0, lt(this, Re, !0), Ns());
}, /** Undoes `#enableFocusabilityProxy`. */
po = function() {
  $(this, Re) && ($(this, vo) !== null ? $(this, ft).setAttribute("tabindex", $(this, vo)) : $(this, ft).removeAttribute("tabindex"), lt(this, Re, !1), lt(this, vo, null), $(this, q).flush?.(), Ns());
}, /**
* Advances the focusgroup's active tab stop from one item to another. Sets
* the target's `tabindex` to `0` and optionally calls `focus()` on it. The
* previous item's `tabindex` is set to `-1` unless it belongs to a different
* segment (in which case it remains `0` as a segment tab stop). Also disables
* the owner proxy.
*
* @param {HTMLElement} prev - The currently focused item.
* @param {HTMLElement} next - The item to receive focus.
* @param {boolean} [shouldCallFocus=false] - Whether to programmatically
*     call `focus()` on the target element.
*/
Zs = function(o, t, e = !1) {
  t.tabIndex = 0, e && t.focus(), o.tabIndex = $(this, q).sameSegment?.(o, t) ?? !0 ? -1 : 0, pt(this, j, po).call(this), Ns();
}, Oa);
class rs {
  constructor(t, e) {
    this.getItems = t, this.getStart = e;
  }
  get start() {
    return this.getStart?.() ?? null;
  }
  first() {
    return this.getItems()[0] ?? null;
  }
  last() {
    const t = this.getItems();
    return t[t.length - 1] ?? null;
  }
  next(t) {
    const e = this.getItems(), i = e.indexOf(t);
    return i === -1 ? null : e[i + 1] ?? null;
  }
  previous(t) {
    const e = this.getItems(), i = e.indexOf(t);
    return i <= 0 ? null : e[i - 1] ?? null;
  }
  *items() {
    for (const t of this.getItems())
      yield { element: t };
  }
  contains(t) {
    return this.getItems().includes(t);
  }
}
var lb = Object.defineProperty, db = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && lb(t, e, r), r;
};
const Cn = class xd extends T {
  constructor() {
    super(), this.elementInternals = this.attachInternals(), this.isNestedMenu = () => this.parentElement !== null && Wn(this.parentElement) && this.parentElement.getAttribute("role") === "menuitem", this.changedMenuItemHandler = (t) => {
      if (this.menuChildren === void 0)
        return;
      const e = t.target, i = this.menuChildren.indexOf(e);
      if (i !== -1 && e.role === "menuitemradio" && e.checked === !0) {
        for (let s = i - 1; s >= 0; --s) {
          const n = this.menuChildren[s], a = n.role;
          if (a === zt.menuitemradio && (n.checked = !1), a === "separator")
            break;
        }
        const r = this.menuChildren.length - 1;
        for (let s = i + 1; s <= r; ++s) {
          const n = this.menuChildren[s], a = n.role;
          if (a === zt.menuitemradio && (n.checked = !1), a === "separator")
            break;
        }
      }
    }, this.elementInternals.role = "menu";
  }
  itemsChanged(t, e) {
    this.$fastController.isConnected && this.menuChildren !== void 0 && this.setItems();
  }
  /**
   * @internal
   */
  connectedCallback() {
    super.connectedCallback(), this.hasAttribute("focusgroup") || this.setAttribute("focusgroup", "menu"), !this.slot && this.isNestedMenu() && (this.slot = "submenu"), Z.enqueue(() => {
      this.setItems();
    }), this.addEventListener("change", this.changedMenuItemHandler);
  }
  /**
   * @internal
   */
  disconnectedCallback() {
    super.disconnectedCallback(), Array.from(this.children).forEach((t) => {
      z.getNotifier(t).unsubscribe(this, "hidden");
    }), this.menuChildren = void 0, this.removeEventListener("change", this.changedMenuItemHandler);
  }
  /**
   * Focuses the first item in the menu.
   *
   * @public
   */
  focus() {
    Z.enqueue(() => {
      this.menuItems?.find((t) => !t.disabled)?.focus();
    });
  }
  setItems() {
    const t = Array.from(this.children);
    t.forEach((e) => {
      z.getNotifier(e).subscribe(this, "hidden");
    }), this.menuChildren = t.filter((e) => !e.hasAttribute("hidden")), this.menuItems = this.menuChildren?.filter(this.isMenuItemElement);
  }
  /**
   * Method for Observable changes to the hidden attribute of child elements
   */
  handleChange(t, e) {
    e === "hidden" && this.setItems();
  }
  /**
   * check if the item is a menu item
   */
  isMenuItemElement(t) {
    return jm(t) || Wn(t) && !!t.role && t.role in xd.focusableElementRoles;
  }
};
Cn.focusableElementRoles = zt;
db([
  A
], Cn.prototype, "items");
let cb = Cn;
class hb extends cb {
  disconnectedCallback() {
    this.fg?.disconnect(), this.fg = void 0, super.disconnectedCallback();
  }
  setItems() {
    super.setItems(), this.fgItems ?? (this.fgItems = new rs(() => this.menuItems?.filter((t) => !t.hidden) ?? [])), this.fg ? this.fg.update() : this.fg = new is(this, this.fgItems, {
      definition: {
        behavior: "menu",
        axis: "block",
        wrap: !0
      }
    });
  }
}
hb.define(ob);
const ub = `${b.prefix}-menu`, pb = S`${F("inline-block")} ::slotted([slot='trigger']){anchor-name:--menu-trigger}::slotted([popover]){margin:0;max-height:var(--menu-max-height,auto);position-anchor:--menu-trigger;inset:unset;inset-block-start:anchor(outside);inset-inline-start:anchor(self-start);position-try-fallbacks:flip-block,flip-inline,flip-block flip-inline;position:fixed;z-index:1}:host([split]) ::slotted([popover]){inset-inline-start:unset;inset-inline-end:anchor(self-end)}::slotted([popover]:not(:popover-open)){display:none}:host([split]){display:inline-flex}:host([split]) ::slotted([slot='primary-action']){border-inline-end:${U} solid ${Me};border-start-end-radius:0;border-end-end-radius:0}:host([split]) ::slotted([slot='primary-action']:focus-visible){z-index:1}:host([split]) ::slotted([slot='primary-action'][appearance='primary']){border-inline-end:${U} solid white}:host([split]) ::slotted([slot='trigger']){border-inline-start:0;border-start-start-radius:0;border-end-start-radius:0}`;
function fb() {
  return C`<template @keydown=${(o, t) => o.menuKeydownHandler(t.event)}><slot name=primary-action ${J("primaryAction")}></slot><slot name=trigger ${xt({ property: "slottedTriggers", filter: Bi() })}></slot><slot ${xt({ property: "slottedMenuList", filter: Bi() })}></slot></template>`;
}
const gb = fb(), mb = {
  name: ub,
  registry: b.registry,
  styles: pb,
  template: gb
};
var bb = Object.defineProperty, Eo = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && bb(t, e, r), r;
};
class so extends T {
  constructor() {
    super(...arguments), this._open = !1, this.toggleMenu = () => {
      this._menuList?.togglePopover(!this._open);
    }, this.closeMenu = (t) => {
      t?.target instanceof je && (t.target.getAttribute("role") === zt.menuitemcheckbox || t.target.getAttribute("role") === zt.menuitemradio) || (this._menuList?.togglePopover(!1), this.closeOnScroll && document.removeEventListener("scroll", this.closeMenu));
    }, this.openMenu = (t) => {
      this._menuList?.togglePopover(!0), t && this.openOnContext && t.preventDefault(), this.closeOnScroll && document.addEventListener("scroll", this.closeMenu);
    }, this.toggleHandler = (t) => {
      if (t.type === "toggle" && t.newState) {
        const e = t.newState === "open";
        this._trigger?.setAttribute("aria-expanded", `${e}`), this._menuList?.setAttribute("focusgroup", e ? "menu" : "none"), this._open = e, this._open && this.focusMenuList();
      }
    }, this.triggerKeydownHandler = (t) => {
      if (t.defaultPrevented)
        return;
      switch (t.key) {
        case " ":
        case "Enter":
          t.preventDefault(), this.toggleMenu();
          break;
        default:
          return !0;
      }
    }, this.documentClickHandler = (t) => {
      t.composedPath().some((e) => e === this._trigger || e === this._menuList) || this.closeMenu();
    };
  }
  /**
   * Sets up the component when the slotted menu list changes.
   * @param prev - The previous items in the slotted menu list.
   * @param next - The new items in the slotted menu list.
   * @internal
   */
  slottedMenuListChanged(t, e) {
    this._menuListAbortController?.abort(), e?.length && (this._menuList = e[0], this._menuList.popover = this.openOnContext ? "manual" : "", this.addMenuListListeners());
  }
  /**
   * Ensures the trigger is properly set up when the slotted triggers change.
   * This includes setting ARIA attributes and adding event listeners based on the current property values.
   *
   * @param prev - The previous items in the slotted triggers list.
   * @param next - The current items in the slotted triggers list.
   * @internal
   */
  slottedTriggersChanged(t, e) {
    if (this._triggerAbortController?.abort(), e?.length) {
      const i = e[0];
      this._trigger = i, this._trigger?.isConnected && (this._trigger.setAttribute("aria-haspopup", "true"), this._trigger.setAttribute("aria-expanded", `${this._open}`), this.addTriggerListeners());
    }
  }
  /**
   * Called when the element is connected to the DOM.
   * Sets up the component.
   * @public
   */
  connectedCallback() {
    super.connectedCallback(), this.setComponent();
  }
  /**
   * Called when the element is disconnected from the DOM.
   * Removes event listeners.
   * @public
   */
  disconnectedCallback() {
    super.disconnectedCallback(), this._triggerAbortController?.abort(), this._menuListAbortController?.abort();
  }
  /**
   * Sets the component.
   * @deprecated This method is no longer used. Trigger and menu-list listeners are now
   * managed by their respective slot-changed callbacks.
   * @public
   */
  setComponent() {
  }
  /**
   * Focuses on the menu list.
   * @public
   */
  focusMenuList() {
    Z.enqueue(() => {
      this._menuList.focus();
    });
  }
  /**
   * Focuses on the menu trigger.
   * @public
   */
  focusTrigger() {
    Z.enqueue(() => {
      this._trigger.focus();
    });
  }
  /**
   * Called whenever the 'openOnHover' property changes.
   * Adds or removes a 'mouseover' event listener to the trigger based on the new value.
   *
   * @param oldValue - The previous value of 'openOnHover'.
   * @param newValue - The new value of 'openOnHover'.
   * @public
   */
  openOnHoverChanged(t, e) {
    this._trigger && (this._triggerAbortController?.abort(), this.addTriggerListeners());
  }
  /**
   * Called whenever the 'persistOnItemClick' property changes.
   * Adds or removes a 'click' event listener to the menu list based on the new value.
   * @public
   * @param oldValue - The previous value of 'persistOnItemClick'.
   * @param newValue - The new value of 'persistOnItemClick'.
   */
  persistOnItemClickChanged(t, e) {
    this._menuList && (this._menuListAbortController?.abort(), this.addMenuListListeners());
  }
  /**
   * Called whenever the 'openOnContext' property changes.
   * Adds or removes a 'contextmenu' event listener to the trigger based on the new value.
   * @public
   * @param oldValue - The previous value of 'openOnContext'.
   * @param newValue - The new value of 'openOnContext'.
   */
  openOnContextChanged(t, e) {
    e ? this._menuList?.setAttribute("popover", "manual") : this._menuList?.setAttribute("popover", ""), this._trigger && (this._triggerAbortController?.abort(), this.addTriggerListeners());
  }
  /**
   * Called whenever the 'closeOnScroll' property changes.
   * Adds or removes a 'closeOnScroll' event listener to the trigger based on the new value.
   * @public
   * @param oldValue - The previous value of 'closeOnScroll'.
   * @param newValue - The new value of 'closeOnScroll'.
   */
  closeOnScrollChanged(t, e) {
    e ? document.addEventListener("scroll", this.closeMenu) : document.removeEventListener("scroll", this.closeMenu);
  }
  /**
   * Adds trigger-related event listeners.
   * @internal
   */
  addTriggerListeners() {
    this._triggerAbortController = new AbortController();
    const { signal: t } = this._triggerAbortController;
    this._trigger?.addEventListener("keydown", this.triggerKeydownHandler, { signal: t }), this.openOnHover ? this._trigger?.addEventListener("mouseover", this.openMenu, { signal: t }) : this.openOnContext ? (this._trigger?.addEventListener("contextmenu", this.openMenu, { signal: t }), document.addEventListener("click", this.documentClickHandler, { signal: t })) : this._trigger?.addEventListener("click", this.toggleMenu, { signal: t });
  }
  /**
   * Adds menu-list event listeners.
   * @internal
   */
  addMenuListListeners() {
    this._menuListAbortController = new AbortController();
    const { signal: t } = this._menuListAbortController;
    this._menuList?.addEventListener("toggle", this.toggleHandler, { signal: t }), this.persistOnItemClick || this._menuList?.addEventListener("change", this.closeMenu, { signal: t });
  }
  /**
   * Handles keyboard interaction for the menu. Closes the menu and focuses on the trigger when the Escape key is
   * pressed. Closes the menu when the Tab key is pressed.
   *
   * @param e - the keyboard event
   * @public
   */
  menuKeydownHandler(t) {
    if (t.defaultPrevented)
      return;
    switch (t.key) {
      case "Escape":
        t.preventDefault(), this._open && (this.closeMenu(), this.focusTrigger());
        break;
      case "Tab":
        if (this._open && this.closeMenu(), t.shiftKey && t.composedPath()[0] !== this._trigger && t.composedPath()[0].assignedSlot !== this.primaryAction)
          this.focusTrigger();
        else if (t.shiftKey)
          return !0;
      default:
        return !0;
    }
  }
}
Eo([
  p({ attribute: "open-on-hover", mode: "boolean" })
], so.prototype, "openOnHover");
Eo([
  p({ attribute: "open-on-context", mode: "boolean" })
], so.prototype, "openOnContext");
Eo([
  p({ attribute: "close-on-scroll", mode: "boolean" })
], so.prototype, "closeOnScroll");
Eo([
  p({ attribute: "persist-on-item-click", mode: "boolean" })
], so.prototype, "persistOnItemClick");
Eo([
  A
], so.prototype, "slottedMenuList");
Eo([
  A
], so.prototype, "slottedTriggers");
Eo([
  A
], so.prototype, "primaryAction");
so.define(mb);
const vb = `${b.prefix}-message-bar`, xb = S`:host{display:grid;box-sizing:border-box;font-family:${I};font-size:${ct};line-height:${vt};width:100%;background:${Ni};color:${yt};border:1px solid ${Me};padding-inline:${St};border-radius:${D};min-height:36px;align-items:center;grid-template:'icon body actions dismiss'/auto 1fr auto auto;contain:layout style paint}:host([shape='square']){border-radius:0}:host([intent='success']){background-color:${El};border-color:${su}}:host([intent='warning']){background-color:${Ml};border-color:${Pl}}:host([intent='error']){background-color:${Al};border-color:${zl}}:host([layout='multiline']){grid-template-areas:'icon body dismiss' 'actions actions actions';grid-template-columns:auto 1fr auto;grid-template-rows:auto auto 1fr;padding-block:${pr};padding-inline:${St}}.content{grid-area:body;padding-block:${pr};padding-inline:0}:host([layout='multiline']) .content{padding:0}::slotted([slot='icon']){display:flex;grid-area:icon;flex-direction:column;align-items:center;color:${yt};margin-inline-end:${me}}:host([layout='multiline']) ::slotted([slot='icon']){align-items:start;height:100%}::slotted([slot='dismiss']){grid-area:dismiss}.actions{grid-area:actions;display:flex;justify-self:end;margin-inline-end:${me};gap:${me}}:host([layout='multiline']) .actions{margin-block-start:${pr};margin-inline-end:0}:host([layout='multiline']) ::slotted([slot='dismiss']){align-items:start;height:100%}::slotted(*){font-size:inherit}`;
function yb() {
  return C`<slot name=icon></slot><div class=content><slot></slot></div><div class=actions><slot name=actions></slot></div><slot name=dismiss></slot>`;
}
const $b = yb(), kb = {
  name: vb,
  registry: b.registry,
  styles: xb,
  template: $b
};
class wb extends T {
  constructor() {
    super(), this.elementInternals = this.attachInternals(), this.dismissMessageBar = () => {
      this.$emit("dismiss", {});
    }, this.elementInternals.role = "status";
  }
}
wb.define(kb);
const Sb = S`${F("inline-grid")} :host{-webkit-tap-highlight-color:transparent;${ud} align-items:center;background-color:${G};border-radius:${D};box-sizing:border-box;color:${be};column-gap:${Et};cursor:pointer;grid-template-areas:'indicator start content';grid-template-columns:auto auto 1fr;min-height:32px;padding:${oe};text-align:start}.content{grid-area:content;line-height:1}::slotted([slot='start']){grid-area:start}:host(:hover){background-color:${jr};color:${Uo}}:host(:active){background-color:${fn};color:${Go}}:host(${M}){background-color:${G};color:${et};cursor:default}.checkmark-16-filled{fill:currentColor;width:16px}slot[name='checked-indicator']>*,::slotted([slot='checked-indicator']){aspect-ratio:1;flex:0 0 auto;grid-area:indicator;visibility:hidden}:host(${Cs}) :is(slot[name='checked-indicator']>*,::slotted([slot='checked-indicator'])){visibility:visible}:host(${Mo}) .checkmark-16-filled,:host(:not(${Mo})) .checkmark-12-regular{display:none}:host(${Mo}) .checkmark-12-regular{background-color:${G};border-radius:${ve};border:${U} solid ${Ne};box-sizing:border-box;cursor:pointer;fill:transparent;position:relative;visibility:visible;width:16px}:host(${Mo}${Cs}) .checkmark-12-regular{background-color:${wo};border-color:${Ce};fill:${zo}}:host(${M}${Mo}) .checkmark-12-regular{border-color:${ee}}:host(${M}${Mo}${Cs}) .checkmark-12-regular{background-color:${to}}:host([active]){border:${Xt} solid ${Ft}}@supports (selector(:host(:has(*)))){:host(:has([slot='start']:not([size='16']))){column-gap:${oe}}}:host(${Ef}){column-gap:${oe};grid-template-areas:'indicator start content' 'indicator start description'}::slotted([slot='description']){color:${yt};grid-area:description;${pd}}@media (forced-colors:active){:host(${M}){color:GrayText}}`, _b = C.partial(
  /* html */
  '<svg aria-hidden=true class=checkmark-16-filled viewBox="0 0 16 16"><path d="M14.046 3.486a.75.75 0 0 1-.032 1.06l-7.93 7.474a.85.85 0 0 1-1.188-.022l-2.68-2.72a.75.75 0 1 1 1.068-1.053l2.234 2.267l7.468-7.038a.75.75 0 0 1 1.06.032"/></svg> <svg aria-hidden=true class=checkmark-12-regular viewBox="0 0 12 12"><path d="M9.854 3.146a.5.5 0 0 1 0 .708l-4.5 4.5a.5.5 0 0 1-.708 0l-2-2a.5.5 0 1 1 .708-.708L5 7.293l4.146-4.147a.5.5 0 0 1 .708 0"/></svg>'
);
function Ab(o = {}) {
  return C`<slot name=checked-indicator>${Yt(o.checkedIndicator)}</slot>${Pe(o)}<div class=content part=content><slot ${xt({ property: "freeformOutputs", filter: Bi("output") })}></slot></div><div class=description part=description><slot name=description ${xt("descriptionSlot")}></slot></div>`;
}
const Cb = Ab({
  checkedIndicator: _b
}), zb = {
  name: im,
  registry: b.registry,
  styles: Sb,
  template: Cb
};
var Bb = Object.defineProperty, se = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Bb(t, e, r), r;
};
class Ht extends T {
  constructor() {
    super(), this.id = ze("option-"), this.initialValue = "", this.multiple = !1, this.elementInternals = this.attachInternals(), this._value = this.initialValue, this.elementInternals.role = "option";
  }
  /**
   * Sets the selected property to match the currentSelected state.
   *
   * @param prev - the previous selected state
   * @param next - the current selected state
   * @internal
   */
  currentSelectedChanged(t, e) {
    this.selected = !!e;
  }
  /**
   * Updates the selected state when the `selected` attribute is changed, unless the selected state has been changed by the user.
   *
   * @param prev - The previous initial selected state
   * @param next - The current initial selected state
   * @internal
   */
  defaultSelectedChanged(t, e) {
    this.selected = !!e;
  }
  /**
   * Changes the description state of the option when the description slot changes.
   *
   * @param prev - the previous collection of description elements
   * @param next - the current collection of description elements
   * @internal
   */
  descriptionSlotChanged(t, e) {
    L(this.elementInternals, "description", !!e?.length);
  }
  /**
   * Toggles the disabled state when the user changes the `disabled` property.
   *
   * @internal
   */
  disabledChanged(t, e) {
    this.elementInternals.ariaDisabled = this.disabled ? "true" : "false", L(this.elementInternals, "disabled", this.disabled), this.setFormValue(!this.disabled && this.selected ? this.value : null);
  }
  /**
   * Sets the disabled state when the `disabled` attribute changes.
   *
   * @param prev - the previous value
   * @param next - the current value
   * @internal
   */
  disabledAttributeChanged(t, e) {
    this.disabled = !!e;
  }
  /**
   * Sets the value of the option when the `value` attribute changes.
   *
   * @param prev - The previous initial value
   * @param next - The current initial value
   * @internal
   */
  initialValueChanged(t, e) {
    this._value = e;
  }
  /**
   * Updates the multiple state of the option when the multiple property changes.
   *
   * @param prev - the previous multiple state
   * @param next - the current multiple state
   */
  multipleChanged(t, e) {
    L(this.elementInternals, "multiple", e), this.selected = !1;
  }
  /**
   * The associated `<form>` element.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/form | `ElementInternals.form`} property.
   */
  get form() {
    return this.elementInternals.form;
  }
  /**
   * A reference to all associated `<label>` elements.
   *
   * @public
   */
  get labels() {
    return Object.freeze(Array.from(this.elementInternals.labels));
  }
  /**
   * The option's current selected state.
   *
   * @public
   */
  get selected() {
    return z.track(this, "selected"), !!this.currentSelected;
  }
  set selected(t) {
    this.currentSelected = t, Z.enqueue(() => {
      this.elementInternals && (this.setFormValue(t ? this.value : null), this.elementInternals.ariaSelected = t ? "true" : "false", L(this.elementInternals, "selected", t));
    }), z.notify(this, "selected");
  }
  /**
   * The display text of the option.
   *
   * @public
   * @remarks
   * When the option is freeform, the text is the value of the option.
   */
  get text() {
    return this.freeform ? this.value.replace(/\s+/g, " ").trim() : (this.textAttribute ?? this.textContent)?.replace(/\s+/g, " ").trim() ?? "";
  }
  /**
   * The current value of the option.
   *
   * @public
   */
  get value() {
    return z.track(this, "value"), this._value ?? this.text;
  }
  set value(t) {
    this._value = t, this.$fastController.isConnected && (this.setFormValue(this.selected ? t : null), this.freeformOutputs?.forEach((e) => {
      e.value = t;
    }), z.notify(this, "value"));
  }
  connectedCallback() {
    super.connectedCallback(), this.freeform && (this.value = "", this.hidden = !0, this.selected = !1);
  }
  /**
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/setFormValue | `ElementInternals.setFormValue()`} method.
   *
   * @internal
   */
  setFormValue(t, e) {
    if (this.disabled) {
      this.elementInternals.setFormValue(null);
      return;
    }
    this.elementInternals.setFormValue(t, t ?? e);
  }
  /**
   * Toggles the selected state of the control.
   *
   * @param force - Forces the element to be checked or unchecked
   * @public
   */
  toggleSelected(t = !this.selected) {
    this.selected = t;
  }
}
Ht.formAssociated = !0;
se([
  p({ attribute: "current-selected", mode: "boolean" })
], Ht.prototype, "currentSelected");
se([
  p({ attribute: "selected", mode: "boolean" })
], Ht.prototype, "defaultSelected");
se([
  A
], Ht.prototype, "descriptionSlot");
se([
  A
], Ht.prototype, "disabled");
se([
  p({ attribute: "disabled", mode: "boolean" })
], Ht.prototype, "disabledAttribute");
se([
  p({ attribute: "form" })
], Ht.prototype, "formAttribute");
se([
  p({ mode: "boolean" })
], Ht.prototype, "freeform");
se([
  p({ attribute: "id" })
], Ht.prototype, "id");
se([
  p({ attribute: "value", mode: "fromView" })
], Ht.prototype, "initialValue");
se([
  A
], Ht.prototype, "multiple");
se([
  p
], Ht.prototype, "name");
se([
  A
], Ht.prototype, "start");
se([
  p({ attribute: "text", mode: "fromView" })
], Ht.prototype, "textAttribute");
Ht.define(zb);
const Eb = `${b.prefix}-progress-bar`, Nb = S`${F("block")} :host{width:100%;height:2px;overflow-x:hidden;background-color:${wi};border-radius:${D};contain:content;@supports (width:attr(value type(<number>))){--max:attr(max type(<number>),100);--min:attr(min type(<number>),0);--value:attr(value type(<number>),0);--indicator-width:clamp(0%,calc((var(--value) - var(--min))/(var(--max) - var(--min)) * 100%),100%)}}:host([thickness='large']){height:4px}:host([shape='square']){border-radius:${Xr}}.indicator{background-color:${wo};border-radius:inherit;height:100%}:host([value]) .indicator{transition:all 0.2s ease-in-out;@supports (width:attr(value type(<number>))){width:var(--indicator-width)}}:host(:not([value])) .indicator{position:relative;width:33%;background-image:linear-gradient( to right,${wi} 0%,${qt} 50%,${wi} 100% );animation-name:indeterminate;animation-duration:3s;animation-timing-function:linear;animation-iteration-count:infinite}:host([validation-state='error']) .indicator{background-color:${Cl}}:host([validation-state='warning']) .indicator{background-color:${Il}}:host([validation-state='success']) .indicator{background-color:${Nl}}@layer animations{@media (prefers-reduced-motion:no-preference){:host([value]){transition:none}:host(:not([value])) .indicator{animation-duration:0.01ms;animation-iteration-count:1}}}@keyframes indeterminate{0%{inset-inline-start:-33%}100%{inset-inline-start:100%}}@media (forced-colors:active){:host{background-color:CanvasText}.indicator,:host(:is([validation-state='success'],[validation-state='warning'],[validation-state='error'])) .indicator{background-color:Highlight}}`;
function Mb() {
  return C`<div class=indicator part=indicator ${J("indicator")}></div>`;
}
const Ib = Mb(), Pb = {
  name: Eb,
  registry: b.registry,
  styles: Nb,
  template: Ib
};
var Tb = Object.defineProperty, ss = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Tb(t, e, r), r;
};
class Yi extends T {
  constructor() {
    super(), this.elementInternals = this.attachInternals(), this.elementInternals.role = "progressbar";
  }
  /**
   * Updates the indicator width after the element is connected to the DOM via the template.
   * @internal
   */
  indicatorChanged() {
    this.setIndicatorWidth();
  }
  /**
   * Updates the percent complete when the `value` property changes.
   *
   * @internal
   */
  valueChanged(t, e) {
    this.elementInternals && (this.elementInternals.ariaValueNow = typeof e == "number" ? `${e}` : null), this.setIndicatorWidth();
  }
  /**
   * Updates the percent complete when the `min` property changes.
   *
   * @param prev - The previous min value
   * @param next - The current min value
   */
  minChanged(t, e) {
    this.elementInternals && (this.elementInternals.ariaValueMin = typeof e == "number" ? `${e}` : null), this.setIndicatorWidth();
  }
  /**
   * Updates the percent complete when the `max` property changes.
   *
   * @param prev - The previous max value
   * @param next - The current max value
   * @internal
   */
  maxChanged(t, e) {
    this.elementInternals && (this.elementInternals.ariaValueMax = typeof e == "number" ? `${e}` : null), this.setIndicatorWidth();
  }
  /**
   * Sets the width of the indicator element based on the value, min, and max
   * properties. If the browser supports `width: attr(value)`, this method does
   * nothing and allows CSS to handle the width.
   *
   * @internal
   */
  setIndicatorWidth() {
    CSS.supports("width: attr(value type(<number>))") || Z.enqueue(() => {
      if (typeof this.value != "number") {
        this.indicator?.style.removeProperty("width");
        return;
      }
      const t = this.min ?? 0, e = this.max ?? 100, i = this.value ?? 0, r = e - t, s = r === 0 ? 0 : Math.fround((i - t) / r * 100);
      this.indicator?.style.setProperty("width", `${s}%`);
    });
  }
}
ss([
  A
], Yi.prototype, "indicator");
ss([
  p({ converter: Nt })
], Yi.prototype, "value");
ss([
  p({ converter: Nt })
], Yi.prototype, "min");
ss([
  p({ converter: Nt })
], Yi.prototype, "max");
class Lb extends Yi {
}
Lb.define(Pb);
const wa = Qt, Fb = `${b.prefix}-radio-group`, Hb = S`${F("flex")} :host{-webkit-tap-highlight-color:transparent;cursor:pointer;gap:${xn}}:host([orientation='vertical']){flex-direction:column;justify-content:flex-start}:host([orientation='horizontal']){flex-direction:row}::slotted(*){color:${yt}}::slotted(:hover){color:${be}}::slotted(:active){color:${Q}}::slotted(${Wt}){color:${et}}::slotted(${P}){color:${Q}}:host([slot='input']){margin:${Pt} ${me}}`;
function Ob() {
  return C`<template @disabled=${(o, t) => o.disabledRadioHandler(t.event)} @change=${(o, t) => o.changeHandler(t.event)} @click=${(o, t) => o.clickHandler(t.event)} @focusin=${(o, t) => o.focusinHandler(t.event)} @keydown=${(o, t) => o.keydownHandler(t.event)}><slot ${xt("slottedRadios")}></slot></template>`;
}
const Rb = Ob(), Db = {
  name: Fb,
  registry: b.registry,
  styles: Hb,
  template: Rb
};
var Vb = Object.defineProperty, no = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Vb(t, e, r), r;
};
class ke extends T {
  constructor() {
    super(), this.isNavigating = !1, this.dirtyState = !1, this.elementInternals = this.attachInternals(), this.elementInternals.role = "radiogroup", this.elementInternals.ariaOrientation = this.orientation ?? wa.horizontal;
  }
  /**
   * Sets the checked state of the nearest enabled radio when the `checkedIndex` changes.
   *
   * @param prev - the previous index
   * @param next - the current index
   * @internal
   */
  checkedIndexChanged(t, e) {
    this.enabledRadios && this.checkRadio(e);
  }
  /**
   * Sets the `disabled` attribute on all child radios when the `disabled` property changes.
   *
   * @param prev - the previous disabled value
   * @param next - the current disabled value
   * @internal
   */
  disabledChanged(t, e) {
    this.radios && (this.checkedIndex = -1, this.radios?.forEach((i) => {
      i.disabled = !!i.disabledAttribute || !!this.disabled;
    }));
  }
  /**
   * Sets the matching radio to checked when the value changes. If no radio matches the value, no radio will be checked.
   *
   * @param prev - the previous value
   * @param next - the current value
   */
  initialValueChanged(t, e) {
    this.value = e ?? "";
  }
  /**
   * Sets the `name` attribute on all child radios when the `name` property changes.
   *
   * @internal
   */
  nameChanged(t, e) {
    this.isConnected && e && this.radios?.forEach((i) => {
      i.name = this.name;
    });
  }
  /**
   * Sets the ariaOrientation attribute when the orientation changes.
   *
   * @param prev - the previous orientation
   * @param next - the current orientation
   * @internal
   */
  orientationChanged(t, e) {
    this.elementInternals.ariaOrientation = this.orientation ?? wa.horizontal;
  }
  connectedCallback() {
    super.connectedCallback(), this.hasAttribute("focusgroup") || this.setAttribute("focusgroup", "radiogroup wrap");
  }
  /**
   * Updates the enabled radios collection when properties on the child radios change.
   *
   * @param prev - the previous radios
   * @param next - the current radios
   */
  radiosChanged(t, e) {
    const i = e?.length;
    if (!i)
      return;
    !this.name && e.every((n) => n.name === e[0].name) && (this.name = e[0].name);
    const r = this.enabledRadios.findLastIndex((n) => n.initialChecked);
    e.forEach((n, a) => {
      n.ariaPosInSet = `${a + 1}`, n.ariaSetSize = `${i}`, this.initialValue && !this.dirtyState ? n.checked = n.value === this.initialValue : n.checked = a === r, n.name = this.name ?? n.name, n.disabled = !!this.disabled || !!n.disabledAttribute, n.toggleAttribute("focusgroupstart", n.checked && !n.disabled);
    }), !this.dirtyState && this.initialValue && (this.value = this.initialValue), (!this.value || // This logic covers the case when the RadioGroup doesn't have a `value`
    this.value && typeof this.checkedIndex != "number" && r >= 0) && (this.checkedIndex = r);
    const s = e.map((n) => n.id).join(" ").trim();
    s && this.setAttribute("aria-owns", s);
  }
  /**
   *
   * @param prev - the previous required value
   * @param next - the current required value
   */
  requiredChanged(t, e) {
    this.elementInternals.ariaRequired = e ? "true" : null, this.setValidity();
  }
  /**
   * Updates the radios collection when the slotted radios change.
   *
   * @param prev - the previous slotted radios
   * @param next - the current slotted radios
   */
  slottedRadiosChanged(t, e) {
    Z.enqueue(() => {
      this.radios = [...this.querySelectorAll("*")].filter(
        (i) => "elementIdentity" in i.constructor && i.constructor.elementIdentity === "radio"
      );
    });
  }
  /**
   * A collection of child radios that are not disabled.
   *
   * @internal
   */
  get enabledRadios() {
    return this.disabled ? [] : this.radios?.filter((t) => !t.disabled) ?? [];
  }
  /**
   * The validation message. Uses the browser's default validation message for native checkboxes if not otherwise
   * specified (e.g., via `setCustomValidity`).
   *
   * @internal
   */
  get validationMessage() {
    if (this.elementInternals.validationMessage)
      return this.elementInternals.validationMessage;
    if (this.enabledRadios?.[0]?.validationMessage)
      return this.enabledRadios[0].validationMessage;
    if (!this._validationFallbackMessage) {
      const t = document.createElement("input");
      t.type = "radio", t.required = !0, t.checked = !1, this._validationFallbackMessage = t.validationMessage;
    }
    return this._validationFallbackMessage;
  }
  /**
   * The element's validity state.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/validity | `ElementInternals.validity`} property.
   */
  get validity() {
    return this.elementInternals.validity;
  }
  /**
   * The current value of the checked radio.
   *
   * @public
   */
  get value() {
    return z.notify(this, "value"), this.enabledRadios.find((t) => t.checked)?.value ?? null;
  }
  set value(t) {
    const e = this.enabledRadios.findIndex((i) => i.value === t);
    this.checkedIndex = e, this.$fastController.isConnected && (this.setFormValue(t), this.setValidity()), z.track(this, "value");
  }
  /**
   * Sets the checked state of all radios when any radio emits a `change` event.
   *
   * @param e - the change event
   */
  changeHandler(t) {
    if (this === t.target)
      return !0;
    this.dirtyState = !0;
    const e = this.enabledRadios.indexOf(t.target);
    return this.checkRadio(e), this.radios?.filter((i) => i.disabled)?.forEach((i) => {
      i.checked = !1;
    }), !0;
  }
  /**
   * Checks the radio at the specified index.
   *
   * @param index - the index of the radio to check
   * @internal
   */
  checkRadio(t = this.checkedIndex, e = !1) {
    let i = this.checkedIndex;
    this.enabledRadios.forEach((r, s) => {
      const n = s === t;
      r.checked = n, n && (i = s, e && r.$emit("change"));
    }), this.checkedIndex = i, this.setFormValue(this.value), this.setValidity();
  }
  /**
   * Checks the validity of the element and returns the result.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/checkValidity | `HTMLInputElement.checkValidity()`} method.
   */
  checkValidity() {
    return this.elementInternals.checkValidity();
  }
  /**
   * Handles click events for the radio group.
   *
   * @param e - the click event
   * @internal
   */
  clickHandler(t) {
    return this === t.target && this.enabledRadios[Math.max(0, this.checkedIndex)]?.focus(), !0;
  }
  /**
   * Focuses the checked radio or the first enabled radio.
   *
   * @internal
   */
  focus() {
    this.enabledRadios[Math.max(0, this.checkedIndex)]?.focus();
  }
  formResetCallback() {
    this.dirtyState = !1, this.checkedIndex = -1, this.setFormValue(this.value), this.setValidity();
  }
  /**
   * Enables tabbing through the radio group when the group receives focus.
   *
   * @param e - the focus event
   * @internal
   */
  focusinHandler(t) {
    if (!this.disabled && (this.isNavigating || this.value)) {
      this.radios?.forEach((i) => {
        i.disabled && i.checked && (i.checked = !1);
      });
      const e = this.enabledRadios.indexOf(t.target);
      e > -1 && this.checkRadio(e, !0), this.isNavigating = !1;
    }
    return !0;
  }
  /**
   * Handles keydown events for the radio group.
   *
   * @param e - the keyboard event
   * @internal
   */
  keydownHandler(t) {
    switch (t.key) {
      case "ArrowUp":
      case "ArrowDown":
      case "ArrowLeft":
      case "ArrowRight":
      case "Home":
      case "End":
        this.isNavigating = !0;
        break;
      case " ":
        this.checkRadio();
        break;
    }
    return !0;
  }
  /**
   *
   * @param e - the disabled event
   */
  disabledRadioHandler(t) {
    t.detail === !0 && t.target.checked && (this.checkedIndex = -1);
  }
  /**
   * Reports the validity of the element.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/reportValidity | `HTMLInputElement.reportValidity()`} method.
   */
  reportValidity() {
    return this.elementInternals.reportValidity();
  }
  /**
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/setFormValue | `ElementInternals.setFormValue()`} method.
   *
   * @internal
   */
  setFormValue(t, e) {
    this.elementInternals.setFormValue(t, t ?? e);
  }
  /**
   * Sets the validity of the element.
   *
   * @param flags - Validity flags to set.
   * @param message - Optional message to supply. If not provided, the element's `validationMessage` will be used.
   * @param anchor - Optional anchor to use for the validation message.
   *
   * @internal
   * @remarks
   * RadioGroup validation is reported through the individual Radio elements rather than the RadioGroup itself.
   * This is necessary because:
   * 1. Each Radio is form-associated (extends BaseCheckbox which has `formAssociated = true`)
   * 2. Browser validation UIs and screen readers announce validation against individual form controls
   * 3. For groups like RadioGroup, the browser needs to report the error on a specific member of the group
   * 4. We anchor the error to the first Radio so it receives focus and announcement
   *
   * When the group is invalid (required but no selection):
   * - Only the first Radio gets the invalid state with the validation message
   * - Other Radios are kept valid since selecting any of them would satisfy the requirement
   *
   * When the group becomes valid (user selects any Radio):
   * - All Radios are cleared back to valid state
   * - This allows form submission to proceed
   */
  setValidity(t, e, i) {
    if (this.$fastController.isConnected) {
      if (!(this.required && !this.value && !this.disabled)) {
        this.enabledRadios?.forEach((a) => {
          a.elementInternals.setValidity({});
        });
        return;
      }
      const s = { valueMissing: !0, ...t }, n = e ?? this.validationMessage;
      this.enabledRadios?.forEach((a, d) => {
        d === 0 ? a.elementInternals.setValidity(s, n, a) : a.elementInternals.setValidity({});
      });
    }
  }
}
ke.elementIdentity = "radio-group";
ke.formAssociated = !0;
no([
  A
], ke.prototype, "checkedIndex");
no([
  p({ attribute: "disabled", mode: "boolean" })
], ke.prototype, "disabled");
no([
  p({ attribute: "value", mode: "fromView" })
], ke.prototype, "initialValue");
no([
  p
], ke.prototype, "name");
no([
  p
], ke.prototype, "orientation");
no([
  A
], ke.prototype, "radios");
no([
  p({ mode: "boolean" })
], ke.prototype, "required");
no([
  A
], ke.prototype, "slottedRadios");
class jb extends ke {
  disconnectedCallback() {
    this.fg?.disconnect(), super.disconnectedCallback();
  }
  radiosChanged(t, e) {
    super.radiosChanged(t, e), this.fgItems ?? (this.fgItems = new rs(
      () => this.enabledRadios?.filter((i) => !i.hidden) ?? [],
      () => this.enabledRadios?.find((i) => i.checked) ?? null
    )), this.fg ? this.fg.update() : this.fg = new is(this, this.fgItems, {
      definition: {
        behavior: "radiogroup",
        axis: void 0,
        wrap: !0
      }
    });
  }
}
jb.define(Db);
const Wb = `${b.prefix}-radio`, qb = S`${F("inline-flex")} :host{--size:16px;aspect-ratio:1;background-color:${G};border:${U} solid ${Ne};border-radius:${Ut};box-sizing:border-box;position:relative;width:var(--size)}:host([size='large']){--size:20px}.checked-indicator{aspect-ratio:1;border-radius:${Ut};color:${zo};inset:0;margin:auto;position:absolute;width:calc(var(--size) * 0.625)}:host(:not([slot='input']))::after{content:''/'';position:absolute;display:block;inset:-8px;box-sizing:border-box;outline:none;border:${Xt} solid ${bt};border-radius:${D}}:host(:not([slot='input']):focus-visible)::after{border-color:${Ft}}:host(:hover){border-color:${So}}:host(${P}){border-color:${Ce}}:host(${P}) .checked-indicator{background-color:${wo}}:host(${P}:hover) .checked-indicator{background-color:${Do}}:host(:active){border-color:${_o}}:host(${P}:active) .checked-indicator{background-color:${Vo}}:host(:focus-visible){outline:none}:host(${Wt}){background-color:${to};border-color:${ee}}:host(${P}${Wt}) .checked-indicator{background-color:${ee}}@media (forced-colors:active){:host{border-color:FieldText}:host(:not([slot='input']:focus-visible))::after{border-color:Canvas}:host(:not(${Wt}):hover),:host(:not([slot='input']):focus-visible)::after{border-color:Highlight}.checked-indicator{color:HighlightText}:host(${P}) .checked-indicator{background-color:FieldText}:host(${P}:not(${Wt}):hover) .checked-indicator{background-color:Highlight}:host(${Wt}){border-color:GrayText;color:GrayText}:host(${Wt}${P}) .checked-indicator{background-color:GrayText}}`, Xb = C.partial(
  /* html */
  "<span part=checked-indicator class=checked-indicator role=presentation></span>"
);
function Ub(o = {}) {
  return C`<template @click=${(t, e) => t.clickHandler(e.event)} @keydown=${(t, e) => t.keydownHandler(e.event)} @keyup=${(t, e) => t.keyupHandler(e.event)}><slot name=checked-indicator>${Yt(o.checkedIndicator)}</slot></template>`;
}
const Gb = Ub({ checkedIndicator: Xb }), Yb = {
  name: Wb,
  registry: b.registry,
  styles: qb,
  template: Gb
};
class yd extends xe {
  constructor() {
    super(), this.elementInternals.role = "radio";
  }
  /**
   * Toggles the disabled state when the user changes the `disabled` property.
   *
   * @param prev - the previous value of the `disabled` property
   * @param next - the current value of the `disabled` property
   * @internal
   * @override
   */
  disabledChanged(t, e) {
    super.disabledChanged(t, e), this.$emit("disabled", e, { bubbles: !0 });
  }
  /**
   * This method is a no-op for the radio component.
   *
   * @internal
   * @override
   * @remarks
   * To make a group of radio controls required, see `RadioGroup.required`.
   */
  requiredChanged() {
  }
  /**
   * This method is a no-op for the radio component.
   *
   * @internal
   * @override
   * @remarks
   * The radio form value is controlled by the `RadioGroup` component.
   */
  setFormValue() {
  }
  /**
   * Sets the validity of the control.
   *
   * @internal
   * @override
   * @remarks
   * The radio component does not have a `required` attribute, so this method always sets the validity to `true`.
   */
  setValidity() {
    this.elementInternals.setValidity({});
  }
  /**
   * Toggles the checked state of the control.
   *
   * @param force - Forces the element to be checked or unchecked
   * @public
   * @override
   * @remarks
   * The radio checked state is controlled by the `RadioGroup` component, so the `force` parameter defaults to `true`.
   */
  toggleChecked(t = !0) {
    super.toggleChecked(t);
  }
}
yd.elementIdentity = "radio";
yd.define(Yb);
const Kb = `${b.prefix}-rating-display`;
var Zb = Object.defineProperty, Ki = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Zb(t, e, r), r;
};
const Jb = CSS.supports("width: attr(value type(<number>))"), Io = {
  max: "--_attr-max",
  value: "--_attr-value",
  maskImageFilled: "--_mask-image-filled",
  maskImageOutlined: "--_mask-image-outlined"
};
function Mr(o) {
  return o ? ["data:image/svg+xml", encodeURIComponent(o.replace(/\n/g, "").replace(/\s+/g, " "))].join(",") : "";
}
class ei extends T {
  constructor() {
    super(), this.elementInternals = this.attachInternals(), this.defaultCustomIconViewBox = "0 0 20 20", this.elementInternals.role = "img", this.numberFormatter = new Intl.NumberFormat();
  }
  /**
   * Updates the icon when the referenced slot is bound in the template.
   *
   * @internal
   */
  iconSlotChanged() {
    this.handleSlotChange();
  }
  maxChanged() {
    this.setCustomPropertyValue("max");
  }
  valueChanged() {
    this.setCustomPropertyValue("value");
  }
  connectedCallback() {
    super.connectedCallback(), this.setCustomPropertyValue("value"), this.setCustomPropertyValue("max");
  }
  /**
   * Returns "count" as string, formatted according to the locale.
   *
   * @internal
   */
  get formattedCount() {
    return this.count ? this.numberFormatter.format(this.count) : "";
  }
  /** @internal */
  handleSlotChange() {
    const t = this.iconSlot.assignedElements()?.find((e) => e.nodeName.toLowerCase() === "svg");
    this.renderSlottedIcon(t ?? null);
  }
  renderSlottedIcon(t) {
    if (!t) {
      this.display.style.removeProperty(Io.maskImageFilled), this.display.style.removeProperty(Io.maskImageOutlined);
      return;
    }
    const e = t.innerHTML, i = t.getAttribute("viewBox") ?? this.iconViewBox ?? this.defaultCustomIconViewBox, r = `
            <svg
                viewBox="${i}"
                xmlns="http://www.w3.org/2000/svg"
            >${e}</svg>`, s = `
            <svg
                viewBox="${i}"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                stroke="black"
                stroke-width="2"
            >${e}</svg>`;
    this.display.style.setProperty(Io.maskImageFilled, `url(${Mr(r)})`), this.display.style.setProperty(Io.maskImageOutlined, `url(${Mr(s)})`);
  }
  setCustomPropertyValue(t) {
    requestAnimationFrame(() => {
      if (!this.display || Jb)
        return;
      const e = this[t];
      typeof e != "number" || Number.isNaN(e) ? this.display.style.removeProperty(Io[t]) : this.display.style.setProperty(Io[t], `${e}`);
    });
  }
}
Ki([
  A
], ei.prototype, "iconSlot");
Ki([
  p({ converter: Nt })
], ei.prototype, "count");
Ki([
  p({ attribute: "icon-view-box" })
], ei.prototype, "iconViewBox");
Ki([
  p({ converter: Nt })
], ei.prototype, "max");
Ki([
  p({ converter: Nt })
], ei.prototype, "value");
const $d = '<path d="M5.28347 1.54605C5.57692 0.951448 6.42479 0.951449 6.71825 1.54605L7.82997 3.79866L10.3159 4.15988C10.9721 4.25523 11.2341 5.0616 10.7592 5.52443L8.96043 7.27785L9.38507 9.7537C9.49716 10.4072 8.81122 10.9056 8.22431 10.597L6.00086 9.4281L3.7774 10.597C3.19049 10.9056 2.50455 10.4072 2.61664 9.7537L3.04128 7.27784L1.24246 5.52443C0.767651 5.0616 1.02966 4.25523 1.68584 4.15988L4.17174 3.79865L5.28347 1.54605Z" />', Qb = `
<svg viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">${$d}</svg>
`, tv = `
<svg viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg"
    fill="none" stroke="black" stroke-width="2"
>${$d}</svg>
`;
function ev() {
  return C`<div ${J("display")} class=display aria-hidden=true></div><slot name=icon ${J("iconSlot")} @slotchange=${(o) => o.handleSlotChange()}></slot><slot name=value><span class=value-label aria-hidden=true>${(o) => o.value}</span></slot><slot name=count><span class=count-label aria-hidden=true>${(o) => o.formattedCount}</span></slot>`;
}
const ov = ev(), iv = S`${F("inline-flex")} :host{--_icon-size:16px;--_icon-gradient-degree:90deg;--_icon-color-value:${fu};--_icon-color-empty:${Ll};--_default-value:0;--_default-max:5;--_mask-image-filled:url(${Mr(Qb)});--_mask-image-outlined:url(${Mr(tv)});--_mask-position-x:left;align-items:center;color:${Q};font-family:${I};font-size:${ct};line-height:${vt};contain:layout style;user-select:none}:host(:dir(rtl)){--_icon-gradient-degree:-90deg;--_mask-position-x:right}:host([size='small']){--_icon-size:12px}:host([size='large']){--_icon-size:20px;font-size:${it};line-height:${ht}}::slotted([slot='icon']){display:none}:host([color='neutral']){--_icon-color-value:${Q};--_icon-color-empty:${wi}}:host([color='brand']){--_icon-color-value:${Vr};--_icon-color-empty:${kl}}@supports (width:attr(value type(<number>))){:host{--_attr-value:attr(value type(<number>));--_attr-max:attr(max type(<number>))}}:host([compact]) .display{--_max:1}.display{--_value:max(0,round(var(--_attr-value,var(--_default-value)) * 2)/2);--_max:max(1,var(--_attr-max,var(--_default-max)));--_mask-inline-size:calc(var(--_icon-size) + ${dt});--_icon-gradient-stop-visual-adjustment:0px;--_icon-gradient-stop:calc( var(--_mask-inline-size) * var(--_value) - var(--_icon-gradient-stop-visual-adjustment) );background-image:linear-gradient( var(--_icon-gradient-degree),var(--_icon-color-value) var(--_icon-gradient-stop),var(--_icon-color-empty) calc(var(--_icon-gradient-stop) + 0.5px) );block-size:var(--_icon-size);display:grid;inline-size:calc(var(--_max) * var(--_mask-inline-size) - ${dt}/2);mask-image:var(--_mask-image-filled);mask-repeat:repeat no-repeat;mask-size:var(--_mask-inline-size) var(--_icon-size);mask-position:var(--_mask-position-x) center}.value-label,::slotted([slot='value']){display:block;margin-inline-start:${Et};font-weight:${gt}}:host([size='small']) .value-label,:host([size='small']) ::slotted([slot='value']){margin-inline-start:${dt}}:host([size='large']) .value-label,:host([size='large']) ::slotted([slot='value']){margin-inline-start:${oe}}:host(:not([count])) .count-label{display:none}.count-label::before,::slotted([slot='count'])::before{content:'·';margin-inline:${Et}}:host([size='small']) .count-label::before,:host([size='small']) ::slotted([slot='count'])::before{margin-inline:${dt}}:host([size='large']) .count-label::before,:host([size='large']) ::slotted([slot='count'])::before{margin-inline:${oe}}@media (forced-colors:active){.display{--_icon-color-value:CanvasText;--_icon-color-empty:Canvas;--_icon-gradient-stop-visual-adjustment:0.5px;forced-color-adjust:none}.display::before{background-color:var(--_icon-color-value);content:'';grid-area:1/1/-1/-1;mask:inherit;mask-image:var(--_mask-image-outlined)}}`, rv = {
  name: Kb,
  registry: b.registry,
  styles: iv,
  template: ov
};
class sv extends ei {
}
sv.define(rv);
const nv = Qt, av = {
  singleValue: "single-value"
}, lv = `${b.prefix}-slider`, dv = S`${F("inline-grid")} :host{--thumb-size:20px;--track-margin-inline:calc(var(--thumb-size)/2);--track-size:4px;--track-overhang:calc(var(--track-size)/-2);--rail-color:${wo};--track-color:${Ne};--slider-direction:90deg;--border-radius:${D};--step-marker-inset:var(--track-overhang) -1px;position:relative;align-items:center;justify-content:center;box-sizing:border-box;outline:none;user-select:none;touch-action:none;min-width:120px;min-height:32px;grid-template-rows:1fr var(--thumb-size) 1fr;grid-template-columns:var(--track-margin-inline) 1fr var(--track-margin-inline)}:host(:hover){--rail-color:${Do}}:host(:active){--rail-color:${Vo}}:host(${M}){--rail-color:${et};--track-color:${to}}:host(:not(${M})){cursor:pointer}:host(:dir(rtl)){--slider-direction:-90deg}:host([size='small']){--thumb-size:16px;--track-overhang:-1px;--track-size:2px;--border-radius:${ve}}:host([orientation='vertical']){--slider-direction:0deg;--step-marker-inset:-1px var(--track-overhang);min-height:120px;grid-template-rows:var(--track-margin-inline) 1fr var(--track-margin-inline);grid-template-columns:1fr var(--thumb-size) 1fr;width:unset;min-width:32px;justify-items:center}:host(:not([slot='input']):focus-visible){box-shadow:0 0 0 2pt ${Ft};outline:1px solid ${qr}}:host:after,.track{height:var(--track-size);width:100%}:host:after{background-image:linear-gradient( var(--slider-direction),var(--rail-color) 0%,var(--rail-color) 50%,var(--track-color) 50.1%,var(--track-color) 100% );border-radius:var(--border-radius);content:'';grid-row:1/-1;grid-column:1/-1}.track{position:relative;background-color:var(--track-color);grid-row:2/2;grid-column:2/2;forced-color-adjust:none;overflow:hidden}:host([orientation='vertical'])::after,:host([orientation='vertical']) .track{height:100%;width:var(--track-size)}.track::before{content:'';position:absolute;height:100%;border-radius:inherit;inset-inline-start:0;width:var(--slider-progress)}:host(:dir(rtl)) .track::before{width:calc(100% - var(--slider-progress))}:host([orientation='vertical']) .track::before{width:100%;bottom:0;height:var(--slider-progress)}:host([step]) .track::after{content:'';position:absolute;border-radius:inherit;inset:var(--step-marker-inset);background-image:repeating-linear-gradient( var(--slider-direction),#0000 0%,#0000 calc(var(--step-rate) - 1px),${G} calc(var(--step-rate) - 1px),${G} var(--step-rate) )}.thumb-container{position:absolute;grid-row:2/2;grid-column:2/2;transform:translateX(-50%);left:var(--slider-thumb)}:host([orientation='vertical']) .thumb-container{transform:translateY(50%);left:unset;bottom:var(--slider-thumb)}:host(:not(:active)) :is(.thumb-container,.track::before){transition:all 0.2s ease}.thumb{width:var(--thumb-size);height:var(--thumb-size);border-radius:${Ut};box-shadow:0 0 0 calc(var(--thumb-size) * 0.2) ${G} inset;border:calc(var(--thumb-size) * 0.05) solid ${Me};box-sizing:border-box}.thumb,.track::before{background-color:var(--rail-color)}@media (forced-colors:active){.track:hover,.track:active,.track{background:WindowText}.thumb:hover,.thumb:active,.thumb{background:ButtonText}:host(:hover) .track::before,:host(:active) .track::before,.track::before{background:Highlight}}`;
function cv(o = {}) {
  return C`<template @pointerdown=${(t, e) => t.handlePointerDown(e.event)} @keydown=${(t, e) => t.handleKeydown(e.event)}><div ${J("track")} part=track-container class=track style=${(t) => t.position}></div><div ${J("thumb")} part=thumb-container class=thumb-container style=${(t) => t.position} @pointerdown=${(t, e) => t.handleThumbPointerDown(e.event)}><slot name=thumb>${Yt(o.thumb)}</slot></div></template>`;
}
const hv = cv({
  thumb: '<div class="thumb"></div>'
}), uv = {
  name: lv,
  registry: b.registry,
  styles: dv,
  template: hv
};
function kd(o, t, e) {
  return Math.min(Math.max(e, o), t);
}
const zn = {
  fromView(o) {
    const t = parseFloat(o);
    return Number.isNaN(t) ? "" : t.toString();
  },
  toView(o) {
    const t = parseFloat(o);
    return Number.isNaN(t) ? void 0 : t.toString();
  }
};
function Sa(o, t, e, i) {
  let r = kd(0, 1, (o - t) / (e - t));
  return i === Ye.rtl && (r = 1 - r), r;
}
var pv = Object.defineProperty, Mt = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && pv(t, e, r), r;
};
class $t extends T {
  constructor() {
    super(), this.elementInternals = this.attachInternals(), this.direction = Ye.ltr, this.isDragging = !1, this.trackWidth = 0, this.trackMinWidth = 0, this.trackHeight = 0, this.trackLeft = 0, this.trackMinHeight = 0, this.valueTextFormatter = () => "", this.disabled = !1, this.min = "", this.max = "", this.step = "", this.mode = av.singleValue, this.setupTrackConstraints = () => {
      const t = this.track.getBoundingClientRect();
      this.trackWidth = this.track.clientWidth, this.trackMinWidth = this.track.clientLeft, this.trackHeight = t.top, this.trackMinHeight = t.bottom, this.trackLeft = this.getBoundingClientRect().left, this.trackWidth === 0 && (this.trackWidth = 1);
    }, this.handleThumbPointerDown = (t) => {
      if (this.isDisabled)
        return !0;
      const e = t !== null ? window.addEventListener : window.removeEventListener;
      return e("pointerup", this.handleWindowPointerUp), e("pointermove", this.handlePointerMove, { passive: !0 }), e("touchmove", this.handlePointerMove, { passive: !0 }), e("touchend", this.handleWindowPointerUp), this.isDragging = t !== null, !0;
    }, this.handlePointerMove = (t) => {
      if (this.isDisabled || t.defaultPrevented)
        return;
      const e = window.TouchEvent && t instanceof TouchEvent ? t.touches[0] : t, i = this.thumb.getBoundingClientRect().width, r = this.orientation === Qt.vertical ? e.pageY - document.documentElement.scrollTop : e.pageX - document.documentElement.scrollLeft - this.trackLeft - i / 2;
      this.value = `${this.calculateNewValue(r)}`;
    }, this.handleWindowPointerUp = () => {
      this.stopDragging();
    }, this.stopDragging = () => {
      this.isDragging = !1, this.handlePointerDown(null), this.handleThumbPointerDown(null);
    }, this.handlePointerDown = (t) => {
      if (t === null || !this.isDisabled) {
        const e = t !== null ? window.addEventListener : window.removeEventListener, i = t !== null ? document.addEventListener : document.removeEventListener;
        e("pointerup", this.handleWindowPointerUp), i("mouseleave", this.handleWindowPointerUp), e("pointermove", this.handlePointerMove);
        const r = this.thumb.getBoundingClientRect().width;
        if (t) {
          this.setupTrackConstraints();
          const s = this.orientation === Qt.vertical ? t.pageY - document.documentElement.scrollTop : t.pageX - document.documentElement.scrollLeft - this.trackLeft - r / 2;
          this.value = `${this.calculateNewValue(s)}`;
        }
      }
      return !0;
    }, this.elementInternals.role = "slider", this.elementInternals.ariaOrientation = this.orientation ?? nv.horizontal;
  }
  /**
   * A reference to all associated `<label>` elements.
   *
   * @public
   */
  get labels() {
    return Object.freeze(Array.from(this.elementInternals.labels));
  }
  handleChange(t, e) {
    switch (e) {
      case "min":
      case "max":
        this.setSliderPosition();
      case "step":
        this.handleStepStyles();
        break;
    }
  }
  /**
   * Handles changes to step styling based on the step value
   * NOTE: This function is not a changed callback, stepStyles is not observable
   */
  handleStepStyles() {
    if (this.step) {
      const t = 100 / Math.floor((this.maxAsNumber - this.minAsNumber) / this.stepAsNumber);
      this.stepStyles !== void 0 && this.$fastController.removeStyles(this.stepStyles), this.stepStyles = S`:host{--step-rate:${t}%}`, this.$fastController.addStyles(this.stepStyles);
    } else this.stepStyles !== void 0 && this.$fastController.removeStyles(this.stepStyles);
  }
  /**
   * Sets the value of the input when the value attribute changes.
   *
   * @param prev - The previous value
   * @param next - The current value
   * @internal
   */
  initialValueChanged(t, e) {
    this.$fastController.isConnected ? this.value = e : this._value = e;
  }
  /**
   * The element's validity state.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/validity | `ElementInternals.validity`} property.
   */
  get validity() {
    return this.elementInternals.validity;
  }
  /**
   * The element's validation message.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/en-US/docs/Web/API/ElementInternals/validationMessage | `ElemenentInternals.validationMessage`} property.
   */
  get validationMessage() {
    return this.elementInternals.validationMessage;
  }
  /**
   * Whether the element is a candidate for its owning form's constraint validation.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/en-US/docs/Web/API/ElementInternals/willValidate | `ElemenentInternals.willValidate`} property.
   */
  get willValidate() {
    return this.elementInternals.willValidate;
  }
  /**
   * Checks the element's validity.
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/en-US/docs/Web/API/ElementInternals/checkValidity | `ElemenentInternals.checkValidity`} method.
   */
  checkValidity() {
    return this.elementInternals.checkValidity();
  }
  /**
   * Reports the element's validity.
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/en-US/docs/Web/API/ElementInternals/reportValidity | `ElemenentInternals.reportValidity`} method.
   */
  reportValidity() {
    return this.elementInternals.reportValidity();
  }
  /**
   * Sets a custom validity message.
   * @public
   */
  setCustomValidity(t) {
    this.setValidity({ customError: !!t }, t);
  }
  /**
   * Sets the validity of the control.
   *
   * @param flags - Validity flags to set.
   * @param message - Optional message to supply. If not provided, the control's `validationMessage` will be used.
   * @param anchor - Optional anchor to use for the validation message.
   *
   * @internal
   */
  setValidity(t, e, i) {
    if (this.$fastController.isConnected) {
      if (this.isDisabled) {
        this.elementInternals.setValidity({});
        return;
      }
      this.elementInternals.setValidity(
        { customError: !!e, ...t },
        e ?? this.validationMessage,
        i
      );
    }
  }
  /**
   * The current value of the input.
   *
   * @public
   */
  get value() {
    return z.track(this, "value"), this._value?.toString() ?? "";
  }
  set value(t) {
    if (!this.$fastController.isConnected) {
      this._value = t.toString();
      return;
    }
    const e = parseFloat(t), i = kd(this.minAsNumber, this.maxAsNumber, this.convertToConstrainedValue(e)).toString();
    if (i !== t) {
      this.value = i;
      return;
    }
    this._value = t.toString(), this.elementInternals.ariaValueNow = this._value, this.elementInternals.ariaValueText = this.valueTextFormatter(this._value), this.setSliderPosition(), this.$emit("change"), this.setFormValue(t), z.notify(this, "value");
  }
  /**
   * Resets the form value to its initial value when the form is reset.
   *
   * @internal
   */
  formResetCallback() {
    this.value = this.initialValue ?? this.midpoint;
  }
  /**
   * Disabled the component when its associated form is disabled.
   *
   * @internal
   *
   * @privateRemarks
   * DO NOT change the `disabled` property or attribute here, because if the
   * `disabled` attribute is present, reenabling an ancestor `<fieldset>`
   * element will not reenabling this component.
   */
  formDisabledCallback(t) {
    this.setDisabledSideEffect(t);
  }
  /**
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/setFormValue | `ElementInternals.setFormValue()`} method.
   *
   * @internal
   */
  setFormValue(t, e) {
    this.elementInternals.setFormValue(t, t ?? e);
  }
  directionChanged() {
    this.setSliderPosition();
  }
  /**
   * The value property, typed as a number.
   *
   * @public
   */
  get valueAsNumber() {
    return parseFloat(this.value);
  }
  set valueAsNumber(t) {
    this.value = t.toString();
  }
  valueTextFormatterChanged() {
    typeof this.valueTextFormatter == "function" ? this.elementInternals.ariaValueText = this.valueTextFormatter(this._value) : this.elementInternals.ariaValueText = "";
  }
  disabledChanged() {
    this.setDisabledSideEffect(this.disabled);
  }
  /**
   * Returns true if the component is disabled, taking into account the `disabled`
   * attribute, `aria-disabled` attribute, and the `:disabled` pseudo-class.
   *
   * @internal
   */
  get isDisabled() {
    return this.disabled || this.elementInternals?.ariaDisabled === "true" || this.isConnected && this.matches(":disabled");
  }
  minChanged() {
    this.elementInternals.ariaValueMin = `${this.minAsNumber}`, this.$fastController.isConnected && this.minAsNumber > this.valueAsNumber && (this.value = this.min);
  }
  /**
   * Returns the min property or the default value
   *
   * @internal
   */
  get minAsNumber() {
    if (this.min !== void 0) {
      const t = parseFloat(this.min);
      if (!Number.isNaN(t))
        return t;
    }
    return 0;
  }
  maxChanged() {
    this.elementInternals.ariaValueMax = `${this.maxAsNumber}`, this.$fastController.isConnected && this.maxAsNumber < this.valueAsNumber && (this.value = this.max);
  }
  /**
   * Returns the max property or the default value
   *
   * @internal
   */
  get maxAsNumber() {
    if (this.max !== void 0) {
      const t = parseFloat(this.max);
      if (!Number.isNaN(t))
        return t;
    }
    return 100;
  }
  stepChanged() {
    this.updateStepMultiplier(), this.$fastController.isConnected && (this.value = this._value);
  }
  /**
   * Returns the step property as a number.
   *
   * @internal
   */
  get stepAsNumber() {
    if (this.step !== void 0) {
      const t = parseFloat(this.step);
      if (!Number.isNaN(t) && t > 0)
        return t;
    }
    return 1;
  }
  orientationChanged(t, e) {
    this.elementInternals.ariaOrientation = e ?? Qt.horizontal, this.$fastController.isConnected && this.setSliderPosition();
  }
  connectedCallback() {
    super.connectedCallback(), requestAnimationFrame(() => {
      if (!this.$fastController.isConnected)
        return;
      this.direction = fd(this), this.setDisabledSideEffect(this.disabled), this.updateStepMultiplier(), this.setupTrackConstraints(), this.setupDefaultValue(), this.setSliderPosition(), this.handleStepStyles();
      const t = z.getNotifier(this);
      t.subscribe(this, "max"), t.subscribe(this, "min"), t.subscribe(this, "step");
    }), Ve(this);
  }
  /**
   * @internal
   */
  disconnectedCallback() {
    super.disconnectedCallback();
    const t = z.getNotifier(this);
    t.unsubscribe(this, "max"), t.unsubscribe(this, "min"), t.unsubscribe(this, "step");
  }
  /**
   * Increment the value by the step
   *
   * @public
   */
  increment() {
    const t = this.direction !== Ye.rtl ? Number(this.value) + this.stepAsNumber : Number(this.value) - this.stepAsNumber, e = this.convertToConstrainedValue(t), i = e < this.maxAsNumber ? `${e}` : `${this.maxAsNumber}`;
    this.value = i;
  }
  /**
   * Decrement the value by the step
   *
   * @public
   */
  decrement() {
    const t = this.direction !== Ye.rtl ? Number(this.value) - Number(this.stepAsNumber) : Number(this.value) + Number(this.stepAsNumber), e = this.convertToConstrainedValue(t), i = e > this.minAsNumber ? `${e}` : `${this.minAsNumber}`;
    this.value = i;
  }
  handleKeydown(t) {
    if (this.isDisabled)
      return !0;
    switch (t.key) {
      case "Home":
        t.preventDefault(), this.value = this.direction !== Ye.rtl && this.orientation !== Qt.vertical ? `${this.minAsNumber}` : `${this.maxAsNumber}`;
        break;
      case "End":
        t.preventDefault(), this.value = this.direction !== Ye.rtl && this.orientation !== Qt.vertical ? `${this.maxAsNumber}` : `${this.minAsNumber}`;
        break;
      case "ArrowRight":
      case "ArrowUp":
        t.shiftKey || (t.preventDefault(), this.increment());
        break;
      case "ArrowLeft":
      case "ArrowDown":
        t.shiftKey || (t.preventDefault(), this.decrement());
        break;
    }
    return !0;
  }
  /**
   * Places the thumb based on the current value
   */
  setSliderPosition() {
    const e = Sa(
      parseFloat(this.value),
      this.minAsNumber,
      this.maxAsNumber,
      this.orientation === Qt.vertical ? void 0 : this.direction
    ) * 100;
    this.position = `--slider-thumb: ${e}%; --slider-progress: ${e}%`;
  }
  /**
   * Update the step multiplier used to ensure rounding errors from steps that
   * are not whole numbers
   */
  updateStepMultiplier() {
    const t = this.stepAsNumber + "", e = this.stepAsNumber % 1 ? t.length - t.indexOf(".") - 1 : 0;
    this.stepMultiplier = Math.pow(10, e);
  }
  get midpoint() {
    return `${this.convertToConstrainedValue((this.maxAsNumber + this.minAsNumber) / 2)}`;
  }
  setupDefaultValue() {
    this._value || (this.value = this.initialValue ?? this.midpoint), !Number.isNaN(this.valueAsNumber) && (this.valueAsNumber < this.minAsNumber || this.valueAsNumber > this.maxAsNumber) && (this.value = this.midpoint), this.elementInternals.ariaValueNow = this.value;
  }
  /**
   * Calculate the new value based on the given raw pixel value.
   *
   * @param rawValue - the value to be converted to a constrained value
   * @returns the constrained value
   *
   * @internal
   */
  calculateNewValue(t) {
    this.setupTrackConstraints();
    const e = Sa(
      t,
      this.orientation === Qt.vertical ? this.trackMinHeight : this.trackMinWidth,
      this.orientation === Qt.vertical ? this.trackHeight : this.trackWidth,
      this.orientation === Qt.vertical ? void 0 : this.direction
    ), i = (this.maxAsNumber - this.minAsNumber) * e + this.minAsNumber;
    return this.convertToConstrainedValue(i);
  }
  convertToConstrainedValue(t) {
    isNaN(t) && (t = this.minAsNumber);
    let e = t - this.minAsNumber;
    const i = Math.round(e / this.stepAsNumber), r = e - i * (this.stepMultiplier * this.stepAsNumber) / this.stepMultiplier;
    return e = r >= Number(this.stepAsNumber) / 2 ? e - r + Number(this.stepAsNumber) : e - r, e + this.minAsNumber;
  }
  /**
   * Makes sure the side effects of set up when the disabled state changes.
   */
  setDisabledSideEffect(t = this.isDisabled) {
    Z.enqueue(() => {
      this.elementInternals.ariaDisabled = t.toString(), this.tabIndex = t ? -1 : 0;
    });
  }
}
$t.formAssociated = !0;
Mt([
  p({ attribute: "value", mode: "fromView" })
], $t.prototype, "initialValue");
Mt([
  A
], $t.prototype, "direction");
Mt([
  A
], $t.prototype, "isDragging");
Mt([
  A
], $t.prototype, "position");
Mt([
  A
], $t.prototype, "trackWidth");
Mt([
  A
], $t.prototype, "trackMinWidth");
Mt([
  A
], $t.prototype, "trackHeight");
Mt([
  A
], $t.prototype, "trackLeft");
Mt([
  A
], $t.prototype, "trackMinHeight");
Mt([
  A
], $t.prototype, "valueTextFormatter");
Mt([
  p({ mode: "boolean" })
], $t.prototype, "disabled");
Mt([
  p({ converter: zn })
], $t.prototype, "min");
Mt([
  p({ converter: zn })
], $t.prototype, "max");
Mt([
  p({ converter: zn })
], $t.prototype, "step");
Mt([
  p
], $t.prototype, "orientation");
Mt([
  p
], $t.prototype, "mode");
$t.define(uv);
const fv = `${b.prefix}-spinner`, gv = S`${F("inline-flex")} :host{--duration:1.5s;--indicatorSize:${de};--size:32px;height:var(--size);width:var(--size);contain:strict;content-visibility:auto}:host([size='tiny']){--indicatorSize:${Xt};--size:20px}:host([size='extra-small']){--indicatorSize:${Xt};--size:24px}:host([size='small']){--indicatorSize:${Xt};--size:28px}:host([size='large']){--indicatorSize:${de};--size:36px}:host([size='extra-large']){--indicatorSize:${de};--size:40px}:host([size='huge']){--indicatorSize:${Ws};--size:44px}.progress,.background,.spinner,.start,.end,.indicator{position:absolute;inset:0}.progress,.spinner,.indicator{animation:none var(--duration) infinite ${$n}}.progress{animation-timing-function:linear;animation-name:spin-linear}.background{border:var(--indicatorSize) solid ${Sl};border-radius:50%}:host([appearance='inverted']) .background{border-color:rgba(255,255,255,0.2)}.spinner{animation-name:spin-swing}.start{overflow:hidden;right:50%}.end{overflow:hidden;left:50%}.indicator{color:${wl};box-sizing:border-box;border-radius:50%;border:var(--indicatorSize) solid transparent;border-block-start-color:currentcolor;border-right-color:currentcolor}:host([appearance='inverted']) .indicator{color:${Qh}}.start .indicator{rotate:135deg;inset:0 -100% 0 0;animation-name:spin-start}.end .indicator{rotate:135deg;inset:0 0 0 -100%;animation-name:spin-end}@keyframes spin-linear{100%{transform:rotate(360deg)}}@keyframes spin-swing{0%{transform:rotate(-135deg)}50%{transform:rotate(0deg)}100%{transform:rotate(225deg)}}@keyframes spin-start{0%,100%{transform:rotate(0deg)}50%{transform:rotate(-80deg)}}@keyframes spin-end{0%,100%{transform:rotate(0deg)}50%{transform:rotate(70deg)}}@media (forced-colors:active){.background{display:none}.indicator{border-color:Canvas;border-block-start-color:Highlight;border-right-color:Highlight}}`, mv = C`<slot name=indicator><div class=background></div><div class=progress><div class=spinner><div class=start><div class=indicator></div></div><div class=end><div class=indicator></div></div></div></div></slot>`, bv = {
  name: fv,
  registry: b.registry,
  styles: gv,
  template: mv
};
class vv extends T {
  constructor() {
    super(), this.elementInternals = this.attachInternals(), this.elementInternals.role = "progressbar";
  }
}
class xv extends vv {
}
xv.define(bv);
const yv = `${b.prefix}-switch`, $v = S`${F("inline-flex")} :host{box-sizing:border-box;align-items:center;flex-direction:row;outline:none;user-select:none;contain:content;padding:0 ${dt};width:40px;height:20px;background-color:${qt};border:1px solid ${Ne};border-radius:${Ut}}:host(:enabled){cursor:pointer}:host(:hover){background:none;border-color:${So}}:host(:active){border-color:${_o}}:host(${M}),:host([readonly]){border:1px solid ${ee};background-color:none;pointer:default}:host(${P}){background:${wo};border-color:${wo}}:host(${P}:hover){background:${Do};border-color:${Do}}:host(${P}:active){background:${Vo};border-color:${Vo}}:host(${P}${M}){background:${to};border-color:${ee}}.checked-indicator{height:14px;width:14px;border-radius:50%;margin-inline-start:0;background-color:${yt};transition-duration:${Jr};transition-timing-function:${$n};transition-property:margin-inline-start}:host(${P}) .checked-indicator{background-color:${zo};margin-inline-start:calc(100% - 14px)}:host(${P}:hover) .checked-indicator{background:${Vh}}:host(${P}:active) .checked-indicator{background:${jh}}:host(:hover) .checked-indicator{background-color:${Nh}}:host(:active) .checked-indicator{background-color:${Mh}}:host(${M}) .checked-indicator,:host([readonly]) .checked-indicator{background:${et}}:host(${P}${M}) .checked-indicator{background:${et}}:host(:focus-visible){outline:none}:host(:not([slot='input']):focus-visible){border-color:${bt};outline:${Xt} solid ${bt};outline-offset:1px;box-shadow:${Zr},0 0 0 2px ${Ft}}@media (forced-colors:active){:host{border-color:InactiveBorder}:host(${P}),:host(${P}:active),:host(${P}:hover){background:Highlight;border-color:Highlight}.checked-indicator,:host(:hover) .checked-indicator,:host(:active) .checked-indicator{background-color:CanvasText}:host(${P}) .checked-indicator,:host(${P}:hover) .checked-indicator,:host(${P}:active) .checked-indicator{background-color:HighlightText}:host(${M}) .checked-indicator,:host(${P}${M}) .checked-indicator{background-color:GrayText}}`;
function kv(o = {}) {
  return C`<template @click=${(t, e) => t.clickHandler(e.event)} @input=${(t, e) => t.inputHandler(e.event)} @keydown=${(t, e) => t.keydownHandler(e.event)} @keyup=${(t, e) => t.keyupHandler(e.event)}><slot name=switch>${Yt(o.switch)}</slot></template>`;
}
const wv = kv({
  switch: '<span class="checked-indicator" part="checked-indicator"></span>'
}), Sv = {
  name: yv,
  registry: b.registry,
  styles: $v,
  template: wv
};
class _v extends xe {
  constructor() {
    super(), this.elementInternals.role = "switch";
  }
}
_v.define(Sv);
function hi(o, t = "-tab") {
  return o?.nodeType !== Node.ELEMENT_NODE ? !1 : o.tagName.toLowerCase().endsWith(t);
}
const Av = `${b.prefix}-tab`, Cv = S`${F("inline-flex")} :host{position:relative;flex-direction:row;align-items:center;cursor:pointer;box-sizing:border-box;justify-content:center;line-height:${ht};font-family:${I};font-size:${it};color:${be};fill:currentcolor;grid-row:1;padding:${St} ${ge};border-radius:${D};gap:4px}:host .tab-content{display:inline-flex;flex-direction:column;padding:0 2px;grid-column:3}:host([aria-selected='true']){color:${Q};font-weight:${gt}}:host .tab-content::after{content:var(--textContent);visibility:hidden;height:0;line-height:${ht};font-weight:${gt}}:host([aria-selected='true'])::after{background-color:${Ce};border-radius:${Ut};content:'';inset:0;position:absolute;z-index:2}:host([aria-selected='false']:hover)::after{background-color:${Ao};border-radius:${Ut};content:'';inset:0;position:absolute;z-index:1}@supports (anchor-name:--a) and (text-size-adjust:auto){:host([aria-selected='true'])::after{background-color:transparent}:host([aria-selected='true']:hover)::after{background-color:${Ao}}}:host([aria-selected='true'][disabled])::after{background-color:${et}}::slotted([slot='start']){grid-column:2}::slotted([slot='end']){grid-column:-1}::slotted([slot='start']),::slotted([slot='end']){display:flex}:host([disabled]){cursor:not-allowed;fill:${et};color:${et};pointer-events:none}:host([disabled]:hover)::after{background-color:unset}:host(:focus){outline:none}:host(:focus-visible){border-radius:${ve};box-shadow:0 0 0 3px ${Ft};outline:1px solid ${qr}}@media (forced-colors:active){:host([aria-selected='true'])::after{background-color:Highlight}}`;
function zv(o = {}) {
  return C`<template>${Pe(o)} <span class=tab-content><slot></slot></span>${oo(o)}</template>`;
}
const Bv = zv({}), Ev = {
  name: Av,
  registry: b.registry,
  styles: Cv,
  template: Bv
};
var Nv = Object.defineProperty, Mv = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Nv(t, e, r), r;
};
class Bn extends T {
  constructor() {
    super(), this.elementInternals = this.attachInternals(), this.elementInternals.role = "tab";
  }
  disabledChanged(t, e) {
    this.setDisabledSideEffect(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.slot || (this.slot = "tab"), this.role ?? (this.role = "tab"), this.setDisabledSideEffect(this.disabled), this.styles && this.$fastController.removeStyles(this.styles), this.styles = S`:host{--textContent:'${this.textContent}'}`, this.$fastController.addStyles(this.styles), Ve(this);
  }
  setDisabledSideEffect(t) {
    t ? this.setAttribute("aria-disabled", "true") : this.removeAttribute("aria-disabled"), this.tabIndex = t && this.getAttribute("aria-selected") !== "true" ? -1 : 0;
  }
}
Mv([
  p({ mode: "boolean" })
], Bn.prototype, "disabled");
io(Bn, eo);
Bn.define(Ev);
const sr = Qt, Iv = `${b.prefix}-tablist`, Pv = S`${F("flex")} :host{--tabPaddingInline:${ge};--tabPaddingBlock:${St};--tabIndicatorInsetInline:var(--tabPaddingInline);--tabIndicatorInsetBlock:0;box-sizing:border-box;color:${be};flex-direction:row;position:relative}:host([size='small']){--tabPaddingBlock:${Pi};--tabPaddingInline:${oe}}:host([size='large']){--tabPaddingBlock:${xn};--tabPaddingInline:${ge}}:host([orientation='vertical']){--tabPaddingBlock:${Pt};--tabIndicatorInsetBlock:${Pt};--_col-start-width:0px;display:grid;grid-template-columns:${ge} var(--_col-start-width) 1fr auto ${ge}}:host(:has([slot='start'])){--_col-start-width:24px}@scope{:scope:has([slot='start']){--_col-start-width:24px}}:host([orientation='vertical'][size='small']){--tabPaddingBlock:${Br};--tabIndicatorInsetBlock:${Pi}}:host([orientation='vertical'][size='large']){--tabPaddingBlock:${Pt};--tabIndicatorInsetBlock:${pr}}::slotted([slot='tab']){padding-inline:var(--tabPaddingInline);padding-block:var(--tabPaddingBlock)}:host([orientation='vertical']) ::slotted([role='tab']){justify-content:flex-start;display:grid;gap:0;grid-column:1/-1;grid-template-columns:subgrid;grid-row:unset;padding-inline:0}:host ::slotted([slot='tab'])::after{height:${de};margin-block-start:auto}:host([orientation='vertical']) ::slotted([slot='tab'])::after{width:${de};height:unset;margin-block-start:unset}:host ::slotted([slot='tab'])::before{height:${de};border-radius:${Ut};content:'';inset-inline:var(--tabIndicatorInsetInline);inset-block:var(--tabIndicatorInsetBlock);position:absolute;margin-top:auto}:host ::slotted([slot='tab'])::before{inset-inline:var(--tabIndicatorInsetInline);inset-block:var(--tabIndicatorInsetBlock)}:host ::slotted([slot='tab'][aria-selected='true'])::before{background-color:${et}}:host ::slotted([slot='tab'][aria-selected='false']:hover)::after{height:${de};margin-block-start:auto;transform-origin:left}:host([orientation='vertical']) ::slotted([slot='tab'])::before,:host([orientation='vertical']) ::slotted([slot='tab'][aria-selected='false']:hover)::after{height:unset;width:${de};margin-inline-end:auto;transform-origin:top}:host([size='small']) ::slotted([slot='tab']){font-size:${it};line-height:${ht}}:host([size='large']) ::slotted([slot='tab']){font-size:${Gt};line-height:${re}}:host ::slotted([slot='tab'])::after,:host ::slotted([slot='tab'])::before,:host ::slotted([slot='tab']:hover)::after{inset-inline:var(--tabIndicatorInsetInline)}:host([orientation='vertical']) ::slotted([slot='tab'])::after,:host([orientation='vertical']) ::slotted([slot='tab'])::before,:host([orientation='vertical']) ::slotted([slot='tab']:hover)::after{inset-inline:0;inset-block:var(--tabIndicatorInsetBlock)}:host([disabled]){cursor:not-allowed;color:${et}}:host([disabled]) ::slotted([slot='tab']){pointer-events:none;cursor:not-allowed;color:${et}}:host([disabled]) ::slotted([slot='tab']:after){background-color:${et}}:host([disabled]) ::slotted([slot='tab'][aria-selected='true'])::after{background-color:${et}}:host([disabled]) ::slotted([slot='tab']:hover):before{content:unset}:host([appearance='subtle']) ::slotted([slot='tab']:hover){background-color:${Wr};color:${ul};fill:${Rh}}:host([appearance='subtle']) ::slotted([slot='tab']:active){background-color:${Mi};fill:${Mi};color:${Q}}@supports (anchor-name:--a) and (text-size-adjust:auto){::slotted([slot='tab'][aria-selected='true']){anchor-name:--tab}:host::after{background-color:${Ce};content:'';inline-size:100%;inset-block:auto anchor(end);inset-inline:anchor(center) auto;position:fixed;position-anchor:--tab;transform:translateX(-50%);transition-property:inset-inline,width;transition-duration:${Cp};transition-timing-function:${zp};z-index:3;border-radius:${Ut};width:calc(anchor-size() - var(--tabIndicatorInsetInline) * 2);height:${de}}:host(:dir(rtl))::after{transform:translateX(50%)}:host([orientation='vertical'])::after{inset-block:anchor(center) auto;inset-inline:anchor(start) auto;transform:translateY(-50%);transition-property:inset-block,height;width:${de};height:calc(anchor-size() - var(--tabIndicatorInsetBlock) * 2)}:host([disabled])::after{background-color:${et}}}`, Tv = C`<template @click=${(o, t) => o.handleClick(t.event)} @focusin=${(o, t) => o.handleFocusIn(t.event)}><slot name=tab ${xt("slottedTabs")}></slot></template>`, Lv = {
  name: Iv,
  registry: b.registry,
  styles: Pv,
  template: Tv
};
var Fv = Object.defineProperty, Zi = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Fv(t, e, r), r;
};
class oi extends T {
  constructor() {
    super(), this.elementInternals = this.attachInternals(), this.disabled = !1, this.orientation = sr.horizontal, this.tabs = [], this.tabPanelMap = /* @__PURE__ */ new WeakMap(), this.change = () => {
      this.$emit("change", this.activetab);
    }, this.elementInternals.role = "tablist", this.elementInternals.ariaOrientation = this.orientation ?? sr.horizontal;
  }
  /** @internal */
  disabledChanged(t, e) {
    this.elementInternals && L(this.elementInternals, "disabled", e), this.setTabs({ forceDisabled: !0 });
  }
  orientationChanged(t, e) {
    this.elementInternals && (this.elementInternals.ariaOrientation = e ?? sr.horizontal, ld(this.elementInternals, t, e, sr)), this.setTabs();
  }
  /** @internal */
  activeidChanged(t, e) {
    this.tabs?.length > 0 && this.changeTab(t, e);
  }
  /** @internal */
  slottedTabsChanged(t, e) {
    this.tabs = e?.filter((i) => hi(i)) ?? [];
  }
  /** @internal */
  tabsChanged(t, e) {
    this.tabs?.length > 0 && this.setTabs({ connectToPanel: !0 });
  }
  /**
   * Function that is invoked whenever the selected tab or the tab collection changes.
   */
  setTabs({ connectToPanel: t = !1, forceDisabled: e = !1 } = {}) {
    if (!this.tabs)
      return;
    const i = this.getRootNode();
    let r = "";
    for (const s of this.tabs) {
      if (s.slot !== "tab")
        continue;
      s.id || (s.id = ze("tab-")), e ? s.disabled = this.disabled : s.disabled = s.disabled || this.disabled, !r && !s.disabled && (r = s.id);
      const n = this.activeid === s.id;
      if (s.toggleAttribute("focusgroupstart", n), s.setAttribute("aria-selected", n.toString()), t) {
        const a = s.getAttribute("aria-controls") ?? "", d = i.getElementById(a);
        a && d && (d.role ?? (d.role = "tabpanel"), d.hidden = this.activeid !== s.id, this.tabPanelMap.set(s, d));
      }
    }
    this.disabled || (this.activeid ? this.changeTab(void 0, this.activeid) : r && (this.activeid = r));
  }
  /** @internal */
  handleFocusIn(t) {
    const e = t.target;
    !hi(e) || e.disabled || (this.activeid = e.id);
  }
  /** @internal */
  handleClick(t) {
    if (t.isTrusted)
      return;
    const e = t.target;
    !hi(e) || e.disabled || (this.activeid = e.id);
  }
  changeTab(t, e) {
    const i = this.getRootNode(), r = t ? i.getElementById(t) : null, s = i.getElementById(e);
    if (!hi(s) || s.disabled || !this.contains(s))
      return;
    if (r) {
      r.setAttribute("aria-selected", "false"), hi(r) && r.disabled && (r.tabIndex = -1);
      const a = this.tabPanelMap.get(r);
      a && (a.hidden = !0);
    }
    s.setAttribute("aria-selected", "true");
    const n = this.tabPanelMap.get(s);
    n && (n.hidden = !1), this.activetab = s, this.change();
  }
  /**
   * @internal
   */
  connectedCallback() {
    super.connectedCallback(), this.role ?? (this.role = "tablist"), this.hasAttribute("focusgroup") || this.setAttribute("focusgroup", "tablist inline block"), Ti(
      this,
      () => {
        this.setTabs();
      },
      { shallow: !0 }
    );
  }
}
Zi([
  p({ mode: "boolean" })
], oi.prototype, "disabled");
Zi([
  p
], oi.prototype, "orientation");
Zi([
  p
], oi.prototype, "activeid");
Zi([
  A
], oi.prototype, "slottedTabs");
Zi([
  A
], oi.prototype, "tabs");
class Hv extends oi {
  disconnectedCallback() {
    this.fg?.disconnect(), super.disconnectedCallback();
  }
  tabsChanged(t, e) {
    super.tabsChanged(t, e), this.fgItems ?? (this.fgItems = new rs(
      () => this.tabs?.filter((i) => (i.getAttribute("aria-selected") === "true" || !i.disabled) && !i.hidden) ?? [],
      () => this.activetab ?? null
    )), this.fg ? this.fg.update() : this.fg = new is(this, this.fgItems, {
      definition: {
        behavior: "tablist",
        axis: void 0,
        memory: !1,
        wrap: !0
      }
    });
  }
}
Hv.define(Lv);
const Ov = `${b.prefix}-textarea`, Rv = S`${F("inline-block")} :host{--font-size:${it};--line-height:${ht};--padding-inline:${ge};--padding-block:${Pi};--min-block-size:52px;--block-size:var(--min-block-size);--inline-size:18rem;--border-width:${U};--control-padding-inline:${dt};--color:${Q};--background-color:${G};--border-color:${Me};--border-block-end-color:${Ne};--placeholder-color:${pn};--focus-indicator-color:${Ce};--box-shadow:none;--contain-size:size;--resize:none;color:var(--color);font-family:${I};font-size:var(--font-size);font-weight:${ot};line-height:var(--line-height);position:relative}:host(:hover){--border-color:${Ao};--border-block-end-color:${So}}:host(:active){--border-color:${Ri};--border-block-end-color:${_o}}:host(:focus-within){outline:none}:host([block]:not([hidden])){display:block}:host([size='small']){--font-size:${ct};--line-height:${vt};--min-block-size:40px;--padding-block:${jo};--padding-inline:${oe};--control-padding-inline:${dt}}:host([size='large']){--font-size:${Gt};--line-height:${re};--min-block-size:64px;--padding-block:${Pt};--padding-inline:${St};--control-padding-inline:${oe}}:host([resize='both']:not(${M})){--resize:both}:host([resize='horizontal']:not(${M})){--resize:horizontal}:host([resize='vertical']:not(${M})){--resize:vertical}:host([auto-resize]){--block-size:auto;--contain-size:inline-size}:host([appearance='filled-darker']){--background-color:${Ni};--border-color:var(--background-color);--border-block-end-color:var(--border-color)}:host([appearance='filled-lighter']){--border-color:var(--background-color);--border-block-end-color:var(--border-color)}:host([appearance='filled-darker'][display-shadow]),:host([appearance='filled-lighter'][display-shadow]){--box-shadow:${bn}}:host(${jf}){--border-color:${js};--border-block-end-color:${js}}:host(${M}){--color:${et};--background-color:${qt};--border-color:${ee};--border-block-end-color:var(--border-color);--box-shadow:none;--placeholder-color:${et};cursor:no-drop;user-select:none}.root{background-color:var(--background-color);border:var(--border-width) solid var(--border-color);border-block-end-color:var(--border-block-end-color);border-radius:${D};box-sizing:border-box;box-shadow:var(--box-shadow);contain:paint layout style var(--contain-size);display:grid;grid-template:1fr/1fr;inline-size:var(--inline-size);min-block-size:var(--min-block-size);block-size:var(--block-size);overflow:hidden;padding:var(--padding-block) var(--padding-inline);position:relative;resize:var(--resize)}:host([block]) .root{inline-size:auto}.root::after{border-bottom:2px solid var(--focus-indicator-color);border-radius:0 0 ${D} ${D};box-sizing:border-box;clip-path:inset(calc(100% - 2px) 1px 0px);content:'';height:max(2px,${D});inset:auto -1px 0;position:absolute;transform:scaleX(0);transition-delay:${Wo};transition-duration:${yn};transition-property:transform}:host(:focus-within) .root::after{transform:scaleX(1);transition-property:transform;transition-duration:${Jr};transition-delay:${qo}}:host([readonly]) .root::after,:host(${M}) .root::after{content:none}label{color:var(--color);display:flex;inline-size:fit-content;padding-block-end:${jo};padding-inline-end:${Et}}:host(:empty) label,label[hidden]{display:none}.auto-sizer,.control{box-sizing:border-box;font:inherit;grid-column:1/-1;grid-row:1/-1;letter-space:inherit;padding:0 var(--control-padding-inline)}.auto-sizer{display:none;padding-block-end:2px;pointer-events:none;visibility:hidden;white-space:pre-wrap}:host([auto-resize]) .auto-sizer{display:block}.control{appearance:none;background-color:transparent;border:0;color:inherit;field-sizing:content;max-block-size:100%;outline:0;overflow:auto;resize:none;text-align:inherit}.control:disabled{cursor:inherit}.control::placeholder{color:var(--placeholder-color)}::selection{color:${zo};background-color:${gl}}@media (forced-colors:active){:host{--border-color:FieldText;--border-block-end-color:FieldText;--focus-indicator-color:Highlight;--placeholder-color:FieldText}:host(:hover),:host(:active),:host(:focus-within){--border-color:Highlight;--border-block-end-color:Highlight}:host(${M}){--color:GrayText;--border-color:GrayText;--border-block-end-color:GrayText;--placeholder-color:GrayText}}`;
function Dv() {
  return C`<template><label ${J("labelEl")} for=control part=label><slot name=label ${xt("labelSlottedNodes")}></slot></label><div class=root part=root ${J("rootEl")}><textarea ${J("controlEl")} id=control class=control part=control ?required=${(o) => o.required} ?disabled=${(o) => o.disabled} ?readonly=${(o) => o.readOnly} spellcheck=${(o) => o.spellcheck} autocomplete=${(o) => o.autocomplete} maxlength=${(o) => o.maxLength} minlength=${(o) => o.minLength} placeholder=${(o) => o.placeholder} @change=${(o) => o.handleControlChange()} @select=${(o) => o.handleControlSelect()} @input=${(o) => o.handleControlInput()}></textarea></div><div hidden><slot ${xt("defaultSlottedNodes")}></slot></div></template>`;
}
const Vv = Dv(), jv = {
  name: Ov,
  registry: b.registry,
  shadowOptions: {
    delegatesFocus: !0
  },
  styles: Rv,
  template: Vv
}, Wv = (o) => o.nodeType !== Node.TEXT_NODE || !!o.nodeValue?.trim().length;
var qv = Object.defineProperty, Ot = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && qv(t, e, r), r;
};
class At extends T {
  constructor() {
    super(), this.elementInternals = this.attachInternals(), this.filteredLabelSlottedNodes = [], this.labelSlottedNodes = [], this.userInteracted = !1, this.preConnectControlEl = document.createElement("textarea"), this.autoResize = !1, this.disabled = !1, this.readOnly = !1, this.required = !1, this.spellcheck = !1;
  }
  /**
   * Sets up a mutation observer to watch for changes to the control element's
   * attributes that could affect validity, and binds an input event listener to detect user interaction.
   *
   * @internal
   */
  controlElChanged() {
    this.controlEl.spellcheck = this.spellcheck, this.controlElAttrObserver = new MutationObserver(() => {
      this.setValidity();
    }), this.controlElAttrObserver.observe(this.controlEl, {
      attributes: !0,
      attributeFilter: ["disabled", "required", "readonly", "maxlength", "minlength"]
    }), this.controlEl.addEventListener("input", () => this.userInteracted = !0, { once: !0 });
  }
  defaultSlottedNodesChanged() {
    Z.enqueue(() => {
      const t = this.getContent();
      this.defaultValue = t, this.value = t;
    });
  }
  labelSlottedNodesChanged() {
    this.filteredLabelSlottedNodes = this.labelSlottedNodes.filter(Wv), this.labelEl && (this.labelEl.hidden = !this.filteredLabelSlottedNodes.length), this.filteredLabelSlottedNodes.forEach((t) => {
      t.toggleAttribute("disabled", this.disabled), t.required = this.required;
    });
  }
  autoResizeChanged() {
    this.maybeCreateAutoSizerEl(), L(this.elementInternals, "auto-resize", this.autoResize);
  }
  disabledChanged() {
    this.setDisabledSideEffect(this.disabled);
  }
  /**
   * The form element that’s associated to the element, or `null` if no form is associated.
   *
   * @public
   */
  get form() {
    return this.elementInternals.form;
  }
  /**
   * A `NodeList` of `<label>` element associated with the element.
   * @see The {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLTextAreaElement/labels | `labels`} property
   *
   * @public
   */
  get labels() {
    return this.elementInternals.labels;
  }
  readOnlyChanged() {
    this.elementInternals && (this.elementInternals.ariaReadOnly = `${!!this.readOnly}`, this.setValidity());
  }
  requiredChanged() {
    this.elementInternals.ariaRequired = `${!!this.required}`, this.filteredLabelSlottedNodes?.length && this.filteredLabelSlottedNodes.forEach((t) => t.required = this.required);
  }
  /**
   * The length of the current value.
   * @see The {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLTextAreaElement#textLength | 'textLength'} property
   *
   * @public
   */
  get textLength() {
    return this.controlEl.textLength;
  }
  /**
   * The type of the element, which is always "textarea".
   * @see The {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLTextAreaElement/type | `type`} property
   *
   * @public
   */
  get type() {
    return "textarea";
  }
  /**
   * The element's validity state.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/validity | `ElementInternals.validity`} property.
   */
  get validity() {
    return this.elementInternals.validity;
  }
  /**
   * The validation message.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/validationMessage | `ElementInternals.validationMessage`} property.
   */
  get validationMessage() {
    return this.elementInternals.validationMessage || this.controlEl.validationMessage;
  }
  /**
   * Determines if the control can be submitted for constraint validation.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/willValidate | `ElementInternals.willValidate`} property.
   */
  get willValidate() {
    return this.elementInternals.willValidate;
  }
  /**
   * The text content of the element before user interaction.
   * @see The {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLTextAreaElement#defaultvalue | `defaultValue`} property
   *
   * @public
   * @remarks
   * In order to set the initial/default value, an author should either add the default value in the HTML as the children
   * of the component, or setting this property in JavaScript. Setting `innerHTML`, `innerText`, or `textContent` on this
   * component will not change the default value or the content displayed inside the component.
   */
  get defaultValue() {
    return this.controlEl?.defaultValue ?? this.preConnectControlEl.defaultValue;
  }
  set defaultValue(t) {
    const e = this.controlEl ?? this.preConnectControlEl;
    e.defaultValue = t, this.controlEl && !this.userInteracted && (this.controlEl.value = t);
  }
  /**
   * The value of the element.
   *
   * @public
   * @remarks
   * Reflects the `value` property.
   */
  get value() {
    return this.controlEl?.value ?? this.preConnectControlEl.value;
  }
  set value(t) {
    const e = this.controlEl ?? this.preConnectControlEl;
    e.value = t, this.setFormValue(t), this.setValidity();
  }
  /**
   * @internal
   */
  connectedCallback() {
    super.connectedCallback(), requestAnimationFrame(() => {
      if (!this.$fastController.isConnected)
        return;
      const t = this.preConnectControlEl, e = this.getContent();
      this.defaultValue = e || t?.defaultValue || "", this.value = t?.value || this.defaultValue, this.setFormValue(this.value), this.setValidity(), this.preConnectControlEl = null, this.maybeCreateAutoSizerEl(), Ve(this);
    });
  }
  /**
   * @internal
   */
  disconnectedCallback() {
    super.disconnectedCallback(), this.autoSizerObserver?.disconnect(), this.controlElAttrObserver?.disconnect();
  }
  /**
   * Resets the value to its initial value when the form is reset.
   *
   * @internal
   */
  formResetCallback() {
    this.value = this.defaultValue;
  }
  /**
   * @internal
   */
  formDisabledCallback(t) {
    this.setDisabledSideEffect(t), this.setValidity();
  }
  /**
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/setFormValue | `ElementInternals.setFormValue()`} method.
   *
   * @internal
   */
  setFormValue(t, e) {
    this.elementInternals.setFormValue(t, t ?? e);
  }
  /**
   * Checks the validity of the element and returns the result.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/checkValidity | `HTMLInputElement.checkValidity()`} method.
   */
  checkValidity() {
    return this.elementInternals.checkValidity();
  }
  /**
   * Reports the validity of the element.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/reportValidity | `HTMLInputElement.reportValidity()`} method.
   */
  reportValidity() {
    return this.elementInternals.reportValidity();
  }
  /**
   * Sets the custom validity message.
   * @param message - The message to set
   *
   * @public
   */
  setCustomValidity(t) {
    this.elementInternals?.setValidity({ customError: !!t }, t ? t.toString() : void 0), this.reportValidity();
  }
  /**
   * Sets the validity of the control.
   *
   * @param flags - Validity flags. If not provided, the control's `validity` will be used.
   * @param message - Optional message to supply. If not provided, the control's `validationMessage` will be used. If the control does not have a `validationMessage`, the message will be empty.
   * @param anchor - Optional anchor to use for the validation message. If not provided, the control will be used.
   *
   * @internal
   */
  setValidity(t, e, i) {
    this.elementInternals && (this.disabled || this.readOnly ? this.elementInternals.setValidity({}) : this.elementInternals.setValidity(
      t ?? this.controlEl?.validity,
      e ?? this.controlEl?.validationMessage,
      i ?? this.controlEl
    ), this.userInteracted && this.toggleUserValidityState());
  }
  /**
   * Selects the content in the element.
   *
   * @public
   */
  select() {
    this.controlEl.select();
  }
  /**
   * Gets the content inside the light DOM, if any HTML element is present, use its `outerHTML` value.
   */
  getContent() {
    return this.defaultSlottedNodes?.map((t) => {
      switch (t.nodeType) {
        case Node.ELEMENT_NODE:
          return t.outerHTML;
        case Node.TEXT_NODE:
          return t.textContent.trim();
        default:
          return "";
      }
    }).join("") || "";
  }
  setDisabledSideEffect(t) {
    this.elementInternals.ariaDisabled = `${t}`, this.controlEl && (this.controlEl.disabled = t), this.filteredLabelSlottedNodes?.length && this.filteredLabelSlottedNodes.forEach((e) => e.toggleAttribute("disabled", this.disabled));
  }
  toggleUserValidityState() {
    L(this.elementInternals, "user-invalid", !this.validity.valid), L(this.elementInternals, "user-valid", this.validity.valid);
  }
  // Technique inspired by https://css-tricks.com/the-cleanest-trick-for-autogrowing-textareas/
  // TODO: This should be removed after `field-sizing: content` is widely supported
  // https://caniuse.com/mdn-css_properties_field-sizing_content
  maybeCreateAutoSizerEl() {
    if (!CSS.supports("field-sizing: content")) {
      if (!this.autoResize) {
        this.autoSizerEl?.remove(), this.autoSizerObserver?.disconnect();
        return;
      }
      this.autoSizerEl || (this.autoSizerEl = document.createElement("div"), this.autoSizerEl.classList.add("auto-sizer"), this.autoSizerEl.ariaHidden = "true"), this.rootEl?.prepend(this.autoSizerEl), this.autoSizerObserver || (this.autoSizerObserver = new ResizeObserver((t, e) => {
        const i = window.getComputedStyle(this).writingMode.startsWith("horizontal") ? "height" : "width";
        this.style.getPropertyValue(i) !== "" && (this.autoSizerEl?.remove(), e.disconnect());
      })), this.autoSizerObserver.observe(this);
    }
  }
  /**
   * @internal
   */
  handleControlInput() {
    this.autoResize && this.autoSizerEl && (this.autoSizerEl.textContent = this.value + " "), this.setFormValue(this.value), this.setValidity();
  }
  /**
   * @internal
   */
  handleControlChange() {
    this.toggleUserValidityState(), this.$emit("change");
  }
  /**
   * @internal
   */
  handleControlSelect() {
    this.$emit("select");
  }
}
At.formAssociated = !0;
Ot([
  A
], At.prototype, "controlEl");
Ot([
  A
], At.prototype, "defaultSlottedNodes");
Ot([
  A
], At.prototype, "labelSlottedNodes");
Ot([
  p
], At.prototype, "autocomplete");
Ot([
  p({ attribute: "auto-resize", mode: "boolean" })
], At.prototype, "autoResize");
Ot([
  p({ attribute: "dirname" })
], At.prototype, "dirName");
Ot([
  p({ mode: "boolean" })
], At.prototype, "disabled");
Ot([
  p({ attribute: "form" })
], At.prototype, "initialForm");
Ot([
  p({ attribute: "maxlength", converter: Nt })
], At.prototype, "maxLength");
Ot([
  p({ attribute: "minlength", converter: Nt })
], At.prototype, "minLength");
Ot([
  p
], At.prototype, "name");
Ot([
  p
], At.prototype, "placeholder");
Ot([
  p({ attribute: "readonly", mode: "boolean" })
], At.prototype, "readOnly");
Ot([
  p({ mode: "boolean" })
], At.prototype, "required");
Ot([
  p({
    converter: {
      fromView: (o) => typeof o == "string" ? ["true", ""].includes(o.trim().toLowerCase()) : o,
      toView: (o) => o == null ? null : o.toString()
    }
  })
], At.prototype, "spellcheck");
var Xv = Object.defineProperty, Uv = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && Xv(t, e, r), r;
};
class wd extends At {
  labelSlottedNodesChanged() {
    super.labelSlottedNodesChanged(), this.labelSlottedNodes.forEach((t) => {
      this.size ? t.setAttribute("size", this.size) : t.removeAttribute("size");
    });
  }
  /**
   * @internal
   */
  handleChange(t, e) {
    switch (e) {
      case "size":
        this.labelSlottedNodes.forEach((i) => {
          this.size ? i.setAttribute("size", this.size) : i.removeAttribute("size");
        });
        break;
    }
  }
  /**
   * @internal
   */
  connectedCallback() {
    super.connectedCallback(), z.getNotifier(this).subscribe(this, "size");
  }
  /**
   * @internal
   */
  disconnectedCallback() {
    super.disconnectedCallback(), z.getNotifier(this).unsubscribe(this, "size");
  }
}
Uv([
  p
], wd.prototype, "size");
wd.define(jv);
const Gv = {
  text: "text"
}, Yv = [
  "date",
  "datetime-local",
  "email",
  "month",
  "number",
  "password",
  "search",
  "tel",
  "text",
  "time",
  "url",
  "week"
], Kv = `${b.prefix}-text-input`, Zv = S`${F("block")} :host{font-family:${I};font-size:${it};font-weight:${ot};line-height:${ht};max-width:400px}.label{display:flex;color:${Q};padding-bottom:${jo};flex-shrink:0;padding-inline-end:${Et}}.label[hidden],:host(:empty) .label{display:none}.root{align-items:center;background-color:${G};border:${U} solid ${Me};border-bottom-color:${Ne};border-radius:${D};box-sizing:border-box;height:32px;display:inline-flex;flex-direction:row;gap:${dt};padding:0 ${ge};position:relative;width:100%}:has(.control:user-invalid){border-color:${js}}.root::after{box-sizing:border-box;content:'';position:absolute;left:-1px;bottom:0px;right:-1px;height:max(2px,${D});border-radius:0 0 ${D} ${D};border-bottom:2px solid ${Ce};clip-path:inset(calc(100% - 2px) 1px 0px);transform:scaleX(0);transition-property:transform;transition-duration:${yn};transition-delay:${Wo}}.control{width:100%;height:100%;box-sizing:border-box;color:${Q};border-radius:${D};background:${qt};font-family:${I};font-weight:${ot};font-size:${it};border:none;vertical-align:center}.control:focus-visible{outline:0;border:0}.control::placeholder{color:${pn}}:host ::slotted([slot='start']),:host ::slotted([slot='end']){display:flex;align-items:center;justify-content:center;color:${yt};font-size:${Yo}}:host ::slotted([slot='start']){padding-right:${dt}}:host ::slotted([slot='end']){padding-left:${dt};gap:${Et}}:host(:hover) .root{border-color:${Ao};border-bottom-color:${So}}:host(:active) .root{border-color:${Ri}}:host(:focus-within) .root{outline:transparent solid 2px;border-bottom:0}:host(:focus-within) .root::after{transform:scaleX(1);transition-property:transform;transition-duration:${Jr};transition-delay:${qo}}:host(:focus-within:active) .root:after{border-bottom-color:${_l}}:host([appearance='outline']:focus-within) .root{border:${U} solid ${Me}}:host(:focus-within) .control{color:${Q}}:host(${M}) .root{background:${qt};border:${U} solid ${ee}}:host(${M}) .control::placeholder,:host(${M}) ::slotted([slot='start']),:host(${M}) ::slotted([slot='end']){color:${et}}::selection{color:${zo};background-color:${gl}}:host([control-size='small']) .control{font-size:${ct};font-weight:${ot};line-height:${vt}}:host([control-size='small']) .root{height:24px;gap:${dt};padding:0 ${oe}}:host([control-size='small']) ::slotted([slot='start']),:host([control-size='small']) ::slotted([slot='end']){font-size:${Gt}}:host([control-size='large']) .control{font-size:${Gt};font-weight:${ot};line-height:${re}}:host([control-size='large']) .root{height:40px;gap:${me};padding:0 ${St}}:host([control-size='large']) ::slotted([slot='start']),:host([control-size='large']) ::slotted([slot='end']){font-size:${Ur}}:host([appearance='underline']) .root{background:${qt};border:0;border-radius:0;border-bottom:${U} solid ${Ne}}:host([appearance='underline']:hover) .root{border-bottom-color:${So}}:host([appearance='underline']:active) .root{border-bottom-color:${_o}}:host([appearance='underline']:focus-within) .root{border:0;border-bottom-color:${_o}}:host([appearance='underline']${M}) .root{border-bottom-color:${ee}}:host([appearance='filled-lighter']) .root,:host([appearance='filled-darker']) .root{border:${U} solid ${bt};box-shadow:${bn}}:host([appearance='filled-lighter']) .root{background:${G}}:host([appearance='filled-darker']) .root{background:${Ni}}:host([appearance='filled-lighter']:hover) .root,:host([appearance='filled-darker']:hover) .root{border-color:${Cr}}:host([appearance='filled-lighter']:active) .root,:host([appearance='filled-darker']:active) .root{border-color:${Cr};background:${Ni}}`;
function Jv(o = {}) {
  return C`<template @keydown=${(t, e) => t.keydownHandler(e.event)}><label part=label for=control class=label ${J("controlLabel")}><slot ${xt("defaultSlottedNodes")}></slot></label><div class=root part=root>${Pe(o)} <input class=control part=control id=control @change=${(t, e) => t.changeHandler(e.event)} @input=${(t, e) => t.inputHandler(e.event)} autocomplete=${(t) => t.autocomplete} ?disabled=${(t) => t.disabled} list=${(t) => t.list} maxlength=${(t) => t.maxlength} minlength=${(t) => t.minlength} ?multiple=${(t) => t.multiple} name=${(t) => t.name} pattern=${(t) => t.pattern} placeholder=${(t) => t.placeholder} ?readonly=${(t) => t.readOnly} ?required=${(t) => t.required} size=${(t) => t.size} spellcheck=${(t) => t.spellcheck} type=${(t) => t.type} value=${(t) => t.value} ${J("control")}> ${oo(o)}</div></template>`;
}
const Qv = Jv(), t0 = {
  name: Kv,
  registry: b.registry,
  shadowOptions: {
    delegatesFocus: !0
  },
  styles: Zv,
  template: Qv
};
var e0 = Object.defineProperty, ut = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && e0(t, e, r), r;
};
class rt extends T {
  constructor() {
    super(...arguments), this.type = Gv.text, this.dirtyValue = !1, this.committedValue = "", this.isUserInput = !1, this.elementInternals = this.attachInternals();
  }
  /**
   * Tracks the current value of the input.
   *
   * @param prev - the previous value
   * @param next - the next value
   *
   * @internal
   */
  currentValueChanged(t, e) {
    this.value = e;
  }
  /**
   * Updates the control label visibility based on the presence of default slotted content.
   *
   * @internal
   */
  defaultSlottedNodesChanged(t, e) {
    Z.enqueue(() => {
      this.controlLabel && (this.controlLabel.hidden = !e?.some(
        (i) => i.nodeType === Node.ELEMENT_NODE || i.nodeType === Node.TEXT_NODE && !!i.textContent?.trim()
      ));
    });
  }
  /**
   * Sets the value of the element to the initial value.
   *
   * @internal
   */
  initialValueChanged() {
    this.dirtyValue || (this.value = this.initialValue);
  }
  /**
   * Syncs the `ElementInternals.ariaReadOnly` property when the `readonly` property changes.
   *
   * @internal
   */
  readOnlyChanged() {
    this.$fastController.isConnected && (this.elementInternals.ariaReadOnly = `${!!this.readOnly}`);
  }
  /**
   * Syncs the element's internal `aria-required` state with the `required` attribute.
   *
   * @param previous - the previous required state
   * @param next - the current required state
   *
   * @internal
   */
  requiredChanged(t, e) {
    this.$fastController.isConnected && (this.elementInternals.ariaRequired = `${!!e}`);
  }
  /**
   * Calls the `setValidity` method when the control reference changes.
   *
   * @param prev - the previous control reference
   * @param next - the current control reference
   *
   * @internal
   */
  controlChanged(t, e) {
    Z.enqueue(() => {
      this.$fastController.isConnected && this.setValidity();
    });
  }
  /**
   * The element's validity state.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/validity | `ElementInternals.validity`} property.
   */
  get validity() {
    return this.elementInternals.validity;
  }
  /**
   * The validation message.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/validationMessage | `ElementInternals.validationMessage`} property.
   */
  get validationMessage() {
    return this.elementInternals.validationMessage || this.control.validationMessage;
  }
  /**
   * The current value of the input.
   * @public
   */
  get value() {
    return z.track(this, "value"), this.currentValue;
  }
  set value(t) {
    this.currentValue = t, this.isUserInput || (this.committedValue = t ?? ""), this.elementInternals && this.control && (this.control.value = t ?? "", this.setFormValue(t), this.setValidity(), z.notify(this, "value"));
  }
  /**
   * Determines if the control can be submitted for constraint validation.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/willValidate | `ElementInternals.willValidate`} property.
   */
  get willValidate() {
    return this.elementInternals.willValidate;
  }
  /**
   * The associated form element.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/form | `ElementInternals.form`} property.
   */
  get form() {
    return this.elementInternals.form;
  }
  /**
   * Change event handler for inner control.
   *
   * @internal
   * @privateRemarks
   * "Change" events are not `composable` so they will not permeate the shadow DOM boundary. This function effectively
   * proxies the change event, emitting a `change` event whenever the internal control emits a `change` event.
   */
  changeHandler(t) {
    return this.control.value !== this.committedValue && this.emitChange(t), !0;
  }
  /**
   * Validates, records the committed value, and emits `change` on the host.
   *
   * @internal
   */
  emitChange(t) {
    this.committedValue = this.control.value, this.setValidity(), this.$emit("change", t, {
      bubbles: !0,
      composed: !0
    });
  }
  /**
   * Checks the validity of the element and returns the result.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/checkValidity | `HTMLInputElement.checkValidity()`} method.
   */
  checkValidity() {
    return this.elementInternals.checkValidity();
  }
  /**
   * Clicks the inner control when the component is clicked.
   *
   * @param e - the event object
   */
  clickHandler(t) {
    return t.target === this && this.control?.click(), !0;
  }
  connectedCallback() {
    super.connectedCallback(), this.setFormValue(this.value), this.setValidity(), Ve(this);
  }
  /**
   * Resets the value to its initial value when the form is reset.
   *
   * @internal
   */
  formResetCallback() {
    this.value = this.initialValue, this.dirtyValue = !1;
  }
  /**
   * Handles implicit form submission when the user presses the "Enter" key.
   *
   * @internal
   */
  implicitSubmit() {
    if (!this.elementInternals.form)
      return;
    if (this.elementInternals.form.elements.length === 1) {
      this.elementInternals.form.requestSubmit();
      return;
    }
    const t = [...this.elementInternals.form.elements], e = t.find((r) => r.getAttribute("type") === "submit");
    if (e) {
      e.click();
      return;
    }
    t.filter(
      (r) => Yv.includes(r.getAttribute("type") ?? "")
    ).length > 1 || this.elementInternals.form.requestSubmit();
  }
  /**
   * Handles the internal control's `input` event.
   *
   * @internal
   */
  inputHandler(t) {
    this.dirtyValue = !0, this.isUserInput = !0;
    try {
      this.value = this.control.value;
    } finally {
      this.isUserInput = !1;
    }
    return !0;
  }
  /**
   * Handles the internal control's `keydown` event.
   *
   * @param e - the event object
   * @internal
   */
  keydownHandler(t) {
    return t.key !== "Enter" || t.isComposing || t.keyCode === 229 || t.composedPath()[0] !== this.control || (this.control.value !== this.committedValue && this.emitChange(), this.implicitSubmit()), !0;
  }
  /**
   * Selects all the text in the text field.
   *
   * @public
   * @privateRemarks
   * The `select` event does not permeate the shadow DOM boundary. This function effectively proxies the event,
   * emitting a `select` event whenever the internal control emits a `select` event
   *
   */
  select() {
    this.control.select(), this.$emit("select");
  }
  /**
   * Sets the custom validity message.
   * @param message - The message to set
   *
   * @public
   */
  setCustomValidity(t) {
    this.elementInternals.setValidity({ customError: !0 }, t), this.reportValidity();
  }
  /**
   * Reports the validity of the element.
   *
   * @public
   * @remarks
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/reportValidity | `HTMLInputElement.reportValidity()`} method.
   */
  reportValidity() {
    return this.elementInternals.reportValidity();
  }
  /**
   * Reflects the {@link https://developer.mozilla.org/docs/Web/API/ElementInternals/setFormValue | `ElementInternals.setFormValue()`} method.
   *
   * @internal
   */
  setFormValue(t, e) {
    this.elementInternals?.setFormValue(t, t ?? e);
  }
  /**
   * Sets the validity of the control.
   *
   * @param flags - Validity flags. If not provided, the control's `validity` will be used.
   * @param message - Optional message to supply. If not provided, the control's `validationMessage` will be used. If the control does not have a `validationMessage`, the message will be empty.
   * @param anchor - Optional anchor to use for the validation message. If not provided, the control will be used.
   *
   * @internal
   */
  setValidity(t, e, i) {
    if (this.elementInternals && this.control) {
      if (this.disabled) {
        this.elementInternals.setValidity({});
        return;
      }
      this.elementInternals.setValidity(
        t ?? this.control.validity,
        e ?? this.validationMessage,
        i ?? this.control
      );
    }
  }
}
rt.formAssociated = !0;
ut([
  p
], rt.prototype, "autocomplete");
ut([
  p({ attribute: "current-value" })
], rt.prototype, "currentValue");
ut([
  A
], rt.prototype, "defaultSlottedNodes");
ut([
  p
], rt.prototype, "dirname");
ut([
  p({ mode: "boolean" })
], rt.prototype, "disabled");
ut([
  p({ attribute: "form" })
], rt.prototype, "formAttribute");
ut([
  p({ attribute: "value", mode: "fromView" })
], rt.prototype, "initialValue");
ut([
  p
], rt.prototype, "list");
ut([
  p({ converter: Nt })
], rt.prototype, "maxlength");
ut([
  p({ converter: Nt })
], rt.prototype, "minlength");
ut([
  p({ mode: "boolean" })
], rt.prototype, "multiple");
ut([
  p
], rt.prototype, "name");
ut([
  p
], rt.prototype, "pattern");
ut([
  p
], rt.prototype, "placeholder");
ut([
  p({ attribute: "readonly", mode: "boolean" })
], rt.prototype, "readOnly");
ut([
  p({ mode: "boolean" })
], rt.prototype, "required");
ut([
  p({ converter: Nt })
], rt.prototype, "size");
ut([
  p({
    converter: {
      fromView: (o) => typeof o == "string" ? ["true", ""].includes(o.trim().toLowerCase()) : o,
      toView: (o) => o == null ? null : o.toString()
    }
  })
], rt.prototype, "spellcheck");
ut([
  p
], rt.prototype, "type");
ut([
  A
], rt.prototype, "control");
ut([
  A
], rt.prototype, "controlLabel");
class Sd extends rt {
}
io(Sd, eo);
Sd.define(t0);
const o0 = `${b.prefix}-text`, i0 = S`${F("inline")} :host{font-family:${I};font-size:${it};line-height:${ht};font-weight:${ot};text-align:start}:host([nowrap]),:host([nowrap]) ::slotted(*){white-space:nowrap;overflow:hidden}:host([truncate]),:host([truncate]) ::slotted(*){text-overflow:ellipsis}:host([block]){display:block}:host([italic]){font-style:italic}:host([underline]){text-decoration-line:underline}:host([strikethrough]){text-decoration-line:line-through}:host([underline][strikethrough]){text-decoration-line:line-through underline}:host([size='100']){font-size:${Di};line-height:${Yr}}:host([size='200']){font-size:${ct};line-height:${vt}}:host([size='400']){font-size:${Gt};line-height:${re}}:host([size='500']){font-size:${Yo};line-height:${Kr}}:host([size='600']){font-size:${Ur};line-height:${jl}}:host([size='700']){font-size:${Ol};line-height:${Wl}}:host([size='800']){font-size:${Rl};line-height:${ql}}:host([size='900']){font-size:${Dl};line-height:${Xl}}:host([size='1000']){font-size:${Vl};line-height:${Ul}}:host([font='monospace']){font-family:${vp}}:host([font='numeric']){font-family:${xp}}:host([weight='medium']){font-weight:${yp}}:host([weight='semibold']){font-weight:${gt}}:host([weight='bold']){font-weight:${Gr}}:host([align='center']){text-align:center}:host([align='end']){text-align:end}:host([align='justify']){text-align:justify}::slotted(*){font:inherit;line-height:inherit;text-decoration-line:inherit;text-align:inherit;text-decoration-line:inherit;margin:0}`, r0 = C`<slot></slot>`, s0 = {
  name: o0,
  registry: b.registry,
  styles: i0,
  template: r0
};
class n0 extends T {
  constructor() {
    super(...arguments), this.elementInternals = this.attachInternals();
  }
}
n0.define(s0);
const a0 = `${b.prefix}-toggle-button`, l0 = S`${ts} :host(${st}){border-color:${Me};background-color:${fl};color:${Q};border-width:${U}}:host(${st}:hover){border-color:${Ao};background-color:${jr}}:host(${st}:active){border-color:${Ri};background-color:${fn}}:host(${st}[appearance='primary']:not(:focus-visible)){border-color:transparent}:host(${st}[appearance='primary']){background-color:${Zh};color:${De}}:host(${st}[appearance='primary']:hover){background-color:${yl}}:host(${st}[appearance='primary']:active){background-color:${$l}}:host(${st}[appearance='subtle']){border-color:transparent;background-color:${bl};color:${ur}}:host(${st}[appearance='subtle']:hover){background-color:${Wr};color:${Uo}}:host(${st}[appearance='subtle']:active){background-color:${Mi};color:${Go}}:host(${st}[appearance='outline']),:host(${st}[appearance='transparent']){background-color:${vl}}:host(${st}[appearance='outline']:hover),:host(${st}[appearance='transparent']:hover){background-color:${_r}}:host(${st}[appearance='outline']:active),:host(${st}[appearance='transparent']:active){background-color:${Ar}}:host(${st}[appearance='transparent']){border-color:transparent;color:${Eh}}:host(${st}[appearance='transparent']:hover){color:${wr}}:host(${st}[appearance='transparent']:active){color:${Sr}}@media (forced-colors:active){:host(${st}),:host( ${st}:is([appearance='primary'],[appearance='subtle'],[appearance='outline'],[appearance='transparent']) ){background:SelectedItem}:host(${st}[appearance='primary']){color:SelectedItemText}}`, d0 = _n(), c0 = {
  name: a0,
  registry: b.registry,
  styles: l0,
  template: d0
};
var h0 = Object.defineProperty, _d = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && h0(t, e, r), r;
};
class En extends qi {
  /**
   * Updates the pressed state when the `pressed` property changes.
   *
   * @internal
   */
  pressedChanged() {
    this.setPressedState();
  }
  /**
   * Updates the pressed state when the `mixed` property changes.
   *
   * @param previous - the previous mixed state
   * @param next - the current mixed state
   * @internal
   */
  mixedChanged() {
    this.setPressedState();
  }
  /**
   * Toggles the pressed state of the button.
   *
   * @override
   */
  press() {
    this.pressed = !this.pressed;
  }
  connectedCallback() {
    super.connectedCallback(), this.setPressedState();
  }
  /**
   * Sets the `aria-pressed` attribute based on the `pressed` and `mixed` properties.
   *
   * @internal
   */
  setPressedState() {
    this.elementInternals && (this.elementInternals.ariaPressed = `${this.mixed ? "mixed" : !!this.pressed}`, L(this.elementInternals, "pressed", !!this.pressed || !!this.mixed));
  }
}
_d([
  p({ mode: "boolean" })
], En.prototype, "pressed");
_d([
  p({ mode: "boolean" })
], En.prototype, "mixed");
En.define(c0);
const u0 = `${b.prefix}-tooltip`, p0 = S`${F("inline-flex")} :host(:not(:popover-open)){display:none}:host{--position-area:block-start;--position-try-options:flip-block;--block-offset:${jo};--inline-offset:${Et};background:${G};border-radius:${D};border:1px solid ${bt};box-sizing:border-box;color:${Q};display:inline-flex;filter:drop-shadow(0 0 2px ${eu}) drop-shadow(0 4px 8px ${ou});font-family:${I};font-size:${ct};inset:unset;line-height:${vt};margin:unset;max-width:240px;overflow:visible;padding:4px ${ge} 6px;position:absolute;position-area:var(--position-area);position-try-fallbacks:var(--position-try-options);width:auto;z-index:1}@supports (inset-area:block-start){:host{inset-area:var(--position-area);position-try-fallbacks:var(--position-try-options)}}:host(:is([positioning^='above'],[positioning^='below'],:not([positioning]))){margin-block:var(--block-offset)}:host(:is([positioning^='before'],[positioning^='after'])){margin-inline:var(--inline-offset);--position-try-options:flip-inline}:host([positioning='above-start']){--position-area:block-start span-inline-end}:host([positioning='above']){--position-area:block-start}:host([positioning='above-end']){--position-area:block-start span-inline-start}:host([positioning='below-start']){--position-area:block-end span-inline-end}:host([positioning='below']){--position-area:block-end}:host([positioning='below-end']){--position-area:block-end span-inline-start}:host([positioning='before-top']){--position-area:inline-start span-block-end}:host([positioning='before']){--position-area:inline-start}:host([positioning='before-bottom']){--position-area:inline-start span-block-start}:host([positioning='after-top']){--position-area:inline-end span-block-end}:host([positioning='after']){--position-area:inline-end}:host([positioning='after-bottom']){--position-area:inline-end span-block-start}`, f0 = C`<template><slot></slot></template>`, g0 = {
  name: u0,
  registry: b.registry,
  styles: p0,
  template: f0
};
var m0 = Object.defineProperty, ns = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && m0(t, e, r), r;
};
class Ji extends T {
  constructor() {
    super(), this.elementInternals = this.attachInternals(), this.id = ze("tooltip-"), this.defaultDelay = 250, this.anchor = "", this.anchorPositioningStyleElement = null, this.mouseenterAnchorHandler = () => this.showTooltip(this.delay), this.mouseleaveAnchorHandler = () => this.hideTooltip(this.delay), this.focusAnchorHandler = () => this.showTooltip(0), this.blurAnchorHandler = () => this.hideTooltip(0), this.anchorPositioningReady = !1, this.elementInternals.role = "tooltip";
  }
  /**
   * Updates the fallback styles when the positioning changes.
   *
   * @internal
   */
  positioningChanged() {
    this.setFallbackStyles();
  }
  /**
   * Reference to the anchor element
   * @internal
   */
  get anchorElement() {
    const t = this.getRootNode();
    return (t instanceof ShadowRoot ? t : document).getElementById(this.anchor ?? "");
  }
  connectedCallback() {
    if (super.connectedCallback(), this.popover ?? (this.popover = "auto"), this.ariaHidden ?? (this.ariaHidden = "true"), !this.anchorElement)
      return;
    const t = this.anchorElement.style.anchorName || `--${this.anchor}`, e = this.anchorElement.getAttribute("aria-describedby");
    if (this.anchorElement.setAttribute("aria-describedby", e ? `${e} ${this.id}` : this.id), this.anchorElement.addEventListener("focus", this.focusAnchorHandler), this.anchorElement.addEventListener("blur", this.blurAnchorHandler), this.anchorElement.addEventListener("mouseenter", this.mouseenterAnchorHandler), this.anchorElement.addEventListener("mouseleave", this.mouseleaveAnchorHandler), Nr) {
      Af || (this.anchorElement.style.anchorName = t, this.style.positionAnchor = t);
      return;
    }
    Z.enqueue(() => this.setFallbackStyles());
  }
  disconnectedCallback() {
    if (this.anchorElement?.removeEventListener("focus", this.focusAnchorHandler), this.anchorElement?.removeEventListener("blur", this.blurAnchorHandler), this.anchorElement?.removeEventListener("mouseenter", this.mouseenterAnchorHandler), this.anchorElement?.removeEventListener("mouseleave", this.mouseleaveAnchorHandler), this.anchorElement) {
      const e = (this.anchorElement.getAttribute("aria-describedby") ?? "").trim().split(/\s+/).filter((i) => i !== this.id);
      e.length ? this.anchorElement.setAttribute("aria-describedby", e.join(" ")) : this.anchorElement.removeAttribute("aria-describedby");
    }
    super.disconnectedCallback();
  }
  /**
   * Shows the tooltip
   * @param delay - Number of milliseconds to delay showing the tooltip
   * @internal
   */
  showTooltip(t = this.defaultDelay) {
    if (!this.anchorPositioningReady) {
      this.setFallbackStyles().then(() => {
        this.showTooltip(t);
      });
      return;
    }
    setTimeout(() => {
      this.setAttribute("aria-hidden", "false"), this.showPopover();
    }, t);
  }
  /**
   * Hide the tooltip
   * @param delay - Number of milliseconds to delay hiding the tooltip
   * @internal
   */
  hideTooltip(t = this.defaultDelay) {
    setTimeout(() => {
      if (this.matches(":hover") || this.anchorElement?.matches(":hover")) {
        this.hideTooltip(t);
        return;
      }
      this.setAttribute("aria-hidden", "true"), this.hidePopover();
    }, t);
  }
  /**
   * Sets fallback styles for the tooltip for browsers that do not support CSS anchor positioning.
   * @internal
   */
  async setFallbackStyles() {
    if (Nr) {
      this.anchorPositioningReady = !0;
      return;
    }
    if (!this.anchorElement)
      return;
    const t = this.anchorElement.style.anchorName || `--${this.anchor}`;
    this.anchorPositioningStyleElement || (this.anchorPositioningStyleElement = document.createElement("style"), document.head.append(this.anchorPositioningStyleElement));
    let [e, i] = this.positioning?.split("-") ?? [];
    i || ((e === "above" || e === "below") && (i = "centerX"), (e === "before" || e === "after") && (i = "centerY"));
    const r = {
      above: "bottom: anchor(top);",
      below: "top: anchor(bottom);",
      before: "right: anchor(left);",
      after: "left: anchor(right);"
    }, s = r[e] ?? r.above, n = {
      start: "left: anchor(left);",
      end: "right: anchor(right);",
      top: "top: anchor(top);",
      bottom: "bottom: anchor(bottom);",
      centerX: "left: anchor(center); translate: -50% 0;",
      centerY: "top: anchor(center); translate: 0 -50%;"
    }, a = n[i] ?? n.centerX;
    this.anchorPositioningStyleElement.textContent = /* css */
    `
      #${this.anchor} {
        anchor-name: ${t};
      }
      #${this.id} {
        inset: unset;
        position-anchor: ${t};
        position: fixed;
        ${s}
        ${a}
      }
    `, window.CSS_ANCHOR_POLYFILL && (await window.CSS_ANCHOR_POLYFILL({ elements: [this.anchorPositioningStyleElement] }), this.anchorPositioningReady = !0);
  }
}
ns([
  p
], Ji.prototype, "id");
ns([
  p({ converter: Nt })
], Ji.prototype, "delay");
ns([
  p
], Ji.prototype, "positioning");
ns([
  p
], Ji.prototype, "anchor");
Ji.define(g0);
const b0 = `${b.prefix}-tree`, v0 = S`${F("block")} :host{outline:none}`, x0 = C`<template @click=${(o, t) => o.clickHandler(t.event)} @keydown=${(o, t) => o.keydownHandler(t.event)} @change=${(o, t) => o.changeHandler(t.event)} @toggle=${(o) => o.itemToggleHandler()}><slot ${J("defaultSlot")} @slotchange=${(o) => o.handleDefaultSlotChange()}></slot></template>`, y0 = {
  name: b0,
  registry: b.registry,
  styles: v0,
  template: x0
}, Ad = {
  subtle: "subtle"
}, Cd = {
  small: "small"
};
function ce(o, t = "-tree-item") {
  return o?.nodeType !== Node.ELEMENT_NODE ? !1 : o.tagName.toLowerCase().endsWith(t);
}
const $0 = `${b.prefix}-tree-item`;
var k0 = Object.defineProperty, Nn = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && k0(t, e, r), r;
};
class as extends T {
  constructor() {
    super(), this.currentSelected = null, this.elementInternals = this.attachInternals(), this.elementInternals.role = "tree";
  }
  /**
   * Calls the slot change handler when the `defaultSlot` reference is updated
   * by the template binding.
   *
   * @internal
   */
  defaultSlotChanged() {
    this.handleDefaultSlotChange();
  }
  connectedCallback() {
    super.connectedCallback(), this.hasAttribute("focusgroup") || this.setAttribute("focusgroup", "menu inline block nowrap nomemory");
  }
  /** @internal */
  childTreeItemsChanged() {
    this.updateCurrentSelected();
  }
  /**
   * Updates current selected when slottedTreeItems changes
   */
  updateCurrentSelected() {
    const t = this.querySelector("[selected]");
    this.currentSelected = t;
  }
  /**
   * KeyDown handler
   *
   *  @internal
   */
  keydownHandler(t) {
    if (t.defaultPrevented)
      return;
    const e = t.target;
    if (!ce(e) || this.childTreeItems.length < 1)
      return !0;
    switch (t.key) {
      case "ArrowLeft": {
        e?.childTreeItems?.length && e.expanded ? e.expanded = !1 : ce(e.parentElement) && e.parentElement.focus();
        return;
      }
      case "ArrowRight": {
        if (e?.childTreeItems?.length)
          if (!e.expanded)
            e.expanded = !0;
          else
            return !0;
        return;
      }
      case "Enter": {
        this.clickHandler(t);
        return;
      }
      case " ": {
        e.selected = !0;
        return;
      }
    }
    return !0;
  }
  /**
   * Handles click events bubbling up
   *
   *  @internal
   */
  clickHandler(t) {
    if (t.defaultPrevented)
      return;
    if (!ce(t.target))
      return !0;
    const e = t.target;
    e.toggleExpansion(), e.selected = !0;
  }
  /**
   * Handles the selected-changed events bubbling up
   * from child tree items
   *
   *  @internal
   */
  changeHandler(t) {
    if (t.defaultPrevented)
      return;
    if (!ce(t.target))
      return !0;
    const e = t.target;
    e.selected ? (this.currentSelected && this.currentSelected !== e && ce(this.currentSelected) && (this.currentSelected.selected = !1), this.currentSelected = e) : !e.selected && this.currentSelected === e && (this.currentSelected = null);
  }
  /** @internal */
  handleDefaultSlotChange() {
    this.childTreeItems = this.defaultSlot.assignedElements().filter((t) => ce(t));
  }
  /**
   * All descendant tree items in DOM order, recursively flattened from
   * `childTreeItems`.
   */
  get descendantTreeItems() {
    const t = [], e = (i) => {
      if (i)
        for (const r of i)
          t.push(r), e(r.childTreeItems);
    };
    return e(this.childTreeItems), t;
  }
}
Nn([
  A
], as.prototype, "currentSelected");
Nn([
  A
], as.prototype, "defaultSlot");
Nn([
  A
], as.prototype, "childTreeItems");
var w0 = Object.defineProperty, zd = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && w0(t, e, r), r;
};
class Mn extends as {
  constructor() {
    super(...arguments), this.size = Cd.small, this.appearance = Ad.subtle;
  }
  sizeChanged() {
    this.updateSizeAndAppearance();
  }
  appearanceChanged() {
    this.updateSizeAndAppearance();
  }
  /**
   * child tree items supered change event
   * @internal
   */
  childTreeItemsChanged() {
    super.childTreeItemsChanged(), this.updateSizeAndAppearance(), this.fgItems ?? (this.fgItems = new rs(
      () => this.descendantTreeItems.filter((t) => !t.isHidden),
      () => this.currentSelected ?? null
    )), this.fg ? this.fg.update() : this.fg = new is(this, this.fgItems, {
      definition: {
        behavior: "menu",
        axis: void 0,
        memory: !1
      }
    });
  }
  disconnectedCallback() {
    this.fg?.disconnect(), super.disconnectedCallback();
  }
  /**
   * 1. Update the child items' size based on the tree's size
   * 2. Update the child items' appearance based on the tree's appearance
   */
  updateSizeAndAppearance() {
    this.childTreeItems?.length && this.childTreeItems.forEach((t) => {
      t.size = this.size, t.appearance = this.appearance;
    });
  }
  /** @internal */
  itemToggleHandler() {
    this.fg?.update();
  }
}
zd([
  p
], Mn.prototype, "size");
zd([
  p
], Mn.prototype, "appearance");
Mn.define(y0);
const S0 = S`${F("block")} :host{--_subitem-padding-inline-start:${zr};outline:none;font-size:${it};line-height:${ht}}:host([size='small']){--_subitem-padding-inline-start:${St}}:host(:focus-visible) .positioning-region{box-shadow:${Ss} ${Ss} ${Ss} ${Br} ${Ft} inset}.positioning-region{display:flex;align-items:center;justify-content:space-between;cursor:pointer;height:${Ap};padding-inline-end:${Pt};border-radius:${D};background-color:${ml};color:${be};gap:${Et}}@media (prefers-contrast:more){:host(:focus-visible) .positioning-region{outline:1px solid ${Ft}}}.content{display:flex;align-items:center;gap:${Et}}.chevron{display:flex;align-items:center;flex-shrink:0;justify-content:center;width:${zr};height:${fo};transition:transform ${Er} ${Yl};transform:rotate(0deg)}.chevron:dir(rtl){transform:rotate(180deg)}.chevron svg{inline-size:12px;block-size:12px}.aside{display:flex;align-items:center}.positioning-region:hover{background-color:${Wr};color:${Uo}}.positioning-region:active{background-color:${Mi};color:${Go}}::slotted([slot='start']),::slotted([slot='end']),::slotted(:not([slot])){display:flex;align-items:center;min-width:0}::slotted([slot='start']){flex-shrink:0}::slotted(:not([slot])){padding-inline:${dt}}.items{display:none;padding-inline-start:var(--_subitem-padding-inline-start)}:host([expanded]) .items{display:block}:host([empty]) .chevron,:host([empty]) .items{visibility:hidden}:host([selected]) .positioning-region{background-color:${bl};color:${ur}}:host([selected]) .content,:host([selected]) .chevron{color:${Ih}}:host([size='small']) .positioning-region{height:${fo};padding-inline-start:${St}}:host([appearance='subtle-alpha']) .positioning-region:hover{background-color:${Gh}}:host([appearance='subtle-alpha']) .positioning-region:active{background-color:${Yh}}:host([appearance='subtle-alpha'][selected]) .positioning-region{background-color:${Kh};color:${ur}}:host([appearance='transparent']) .positioning-region{background-color:${qt}}:host([appearance='transparent']) .positioning-region:hover{background-color:${_r}}:host([appearance='transparent']) .positioning-region:active{background-color:${Ar}}:host([appearance='transparent'][selected]) .positioning-region{background-color:${vl};color:${ur}}:host([expanded]) .chevron{transform:rotate(90deg)}`, _0 = C`<svg viewBox="0 0 12 12" fill=currentColor><path d="M4.65 2.15a.5.5 0 000 .7L7.79 6 4.65 9.15a.5.5 0 10.7.7l3.5-3.5a.5.5 0 000-.7l-3.5-3.5a.5.5 0 00-.7 0z"></path></svg>`, A0 = C`<template><div class=positioning-region part=positioning-region><div class=content part=content><span class=chevron part=chevron aria-hidden=true><slot name=chevron>${_0}</slot></span><slot name=start></slot><slot></slot><slot name=end></slot></div><div class=aside part=aside><slot name=aside></slot></div></div><div role=group class=items part=items><slot name=item ${J("itemSlot")} @slotchange=${(o) => o.handleItemSlotChange()}></slot></div></template>`, C0 = {
  name: $0,
  registry: b.registry,
  styles: S0,
  template: A0
};
var z0 = Object.defineProperty, Qi = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && z0(t, e, r), r;
};
class ii extends T {
  constructor() {
    super(), this.elementInternals = this.attachInternals(), this.expanded = !1, this.empty = !1, this.childTreeItems = [], this.elementInternals.role = "treeitem";
  }
  /**
   * Calls the slot change handler when the `itemSlot` reference is updated
   * by the template binding.
   *
   * @internal
   */
  itemSlotChanged() {
    this.handleItemSlotChange();
  }
  connectedCallback() {
    super.connectedCallback(), this.tabIndex = Number(this.getAttribute("tabindex") || "0"), ce(this.parentElement) && (this.slot || (this.slot = "item")), Ve(this);
  }
  /**
   * Handles changes to the expanded attribute
   * @param prev - the previous state
   * @param next - the next state
   *
   * @public
   */
  expandedChanged(t, e) {
    this.$emit("toggle", {
      oldState: t ? "open" : "closed",
      newState: e ? "open" : "closed"
    }), L(this.elementInternals, "expanded", e), this.childTreeItems?.length && (this.elementInternals.ariaExpanded = e ? "true" : "false", requestAnimationFrame(() => {
      const i = document.createTreeWalker(
        this,
        NodeFilter.SHOW_ELEMENT,
        (r) => ce(r) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
      );
      for (; i.nextNode(); ) {
        const r = i.currentNode;
        e ? r.removeAttribute("focusgroup") : (r.selected && (r.selected = !1), r.setAttribute("focusgroup", "none"));
      }
    }));
  }
  /**
   * Handles changes to the selected attribute
   * @param prev - the previous state
   * @param next - the next state
   *
   * @internal
   */
  selectedChanged(t, e) {
    this.$emit("change"), this.elementInternals && (L(this.elementInternals, "selected", e), this.elementInternals.ariaSelected = e ? "true" : "false"), this.toggleAttribute("focusgroupstart", this.selected);
  }
  /**
   * Handles changes to the child tree items
   *
   * @public
   */
  childTreeItemsChanged() {
    this.empty = this.childTreeItems?.length === 0, this.updateChildTreeItems();
  }
  /**
   * Updates the children’s selected states.
   *
   * @public
   */
  updateChildTreeItems() {
    this.childTreeItems?.length && (this.expanded || (this.expanded = Array.from(this.querySelectorAll("[selected]")).some((t) => ce(t))));
  }
  /**
   * Toggle the expansion state of the tree item
   *
   * @public
   */
  toggleExpansion() {
    this.childTreeItems?.length && (this.expanded = !this.expanded);
  }
  /**
   * Whether the tree item is nested
   * @internal
   */
  get isNestedItem() {
    return ce(this.parentElement);
  }
  /**
   * Whether the tree item is nested in a collapsed tree item.
   * @internal
   */
  get isHidden() {
    let t = this.parentElement;
    for (; ce(t); ) {
      if (!t.expanded)
        return !0;
      t = t.parentElement;
    }
    return !1;
  }
  /** @internal */
  handleItemSlotChange() {
    this.childTreeItems = this.itemSlot.assignedElements().filter((t) => ce(t));
  }
}
Qi([
  A
], ii.prototype, "itemSlot");
Qi([
  p({ mode: "boolean" })
], ii.prototype, "expanded");
Qi([
  p({ mode: "boolean" })
], ii.prototype, "selected");
Qi([
  p({ mode: "boolean" })
], ii.prototype, "empty");
Qi([
  A
], ii.prototype, "childTreeItems");
var B0 = Object.defineProperty, Bd = (o, t, e, i) => {
  for (var r = void 0, s = o.length - 1, n; s >= 0; s--)
    (n = o[s]) && (r = n(t, e, r) || r);
  return r && B0(t, e, r), r;
};
class In extends ii {
  constructor() {
    super(...arguments), this.size = Cd.small, this.appearance = Ad.subtle;
  }
  /**
   * Handles changes to the size attribute
   * we update the child tree items' size based on the size
   *  @internal
   */
  sizeChanged() {
    this.updateSizeAndAppearance();
  }
  /**
   * Handles changes to the appearance attribute
   *
   * @internal
   */
  appearanceChanged() {
    this.updateSizeAndAppearance();
  }
  /**
   * child tree items supered change event
   * @internal
   */
  childTreeItemsChanged() {
    super.childTreeItemsChanged(), this.updateSizeAndAppearance();
  }
  /**
   * 1. Update the child items' size based on the tree's size
   * 2. Update the child items' appearance based on the tree's appearance
   *
   * @public
   */
  updateSizeAndAppearance() {
    this.childTreeItems?.length && this.childTreeItems.forEach((t) => {
      t.size = this.size, t.appearance = this.appearance;
    });
  }
}
Bd([
  p
], In.prototype, "size");
Bd([
  p
], In.prototype, "appearance");
In.define(C0);
const E0 = "adoptedStyleSheets" in document, N0 = "CSSScopeRule" in window, _a = /* @__PURE__ */ new WeakMap(), Aa = /* @__PURE__ */ new Map(), Si = /* @__PURE__ */ new WeakMap(), Ms = /* @__PURE__ */ new WeakMap(), ui = new CSSStyleSheet();
function M0(o, t = document) {
  if (!(!t || !F0(t))) {
    if (!E0 || t instanceof HTMLElement && !t.shadowRoot && !N0) {
      const e = t === document ? document.documentElement : t;
      V0(o, e);
      return;
    }
    [document, document.documentElement, document.body].includes(t) ? H0(o) : O0(o, t);
  }
}
const I0 = /^[a-zA-Z_-][a-zA-Z0-9_-]*$/;
function P0(o) {
  return I0.test(o) ? o : "";
}
const T0 = /(;|{|}|\/\*|\*\/|@import|url\s*\(|expression\s*\(|javascript:)/i;
function L0(o) {
  return T0.test(o) ? "" : o;
}
function Js(o) {
  let t = _a.get(o);
  return t === void 0 && (t = Object.keys(o).reduce((e, i) => {
    const r = P0(i), s = L0(o[i].toString());
    return r && s ? `${e}--${r}:${s};` : e;
  }, ""), _a.set(o, t)), t;
}
function F0(o) {
  return [document, document.documentElement].includes(o) || o instanceof HTMLElement && !!o.closest("body");
}
function H0(o) {
  if (o === null) {
    document.adoptedStyleSheets.includes(ui) && ui.replaceSync("");
    return;
  }
  ui.replaceSync(`
    html {
      ${Js(o)}
    }
  `), document.adoptedStyleSheets.includes(ui) || document.adoptedStyleSheets.push(ui);
}
function O0(o, t) {
  if (o === null) {
    t.shadowRoot && Si.has(t) ? Si.get(t).replaceSync("") : (delete t.dataset.fluentTheme, Ca(t));
    return;
  }
  t.shadowRoot ? R0(t).replaceSync(`
      :host {
        ${Js(o)}
      }
    `) : (t.dataset.fluentTheme = D0(Js(o)), Ca(t));
}
function R0(o) {
  if (!Si.has(o)) {
    const t = new CSSStyleSheet();
    Si.set(o, t), o.shadowRoot?.adoptedStyleSheets.push(t);
  }
  return Si.get(o);
}
function D0(o) {
  let t = Aa.get(o);
  if (t === void 0) {
    t = ze("fluent-theme-");
    const e = new CSSStyleSheet();
    Aa.set(o, t), e.replaceSync(`
      @scope ([data-fluent-theme="${t}"]) {
        :scope {
          ${o}
        }
      }
    `), document.adoptedStyleSheets.push(e);
  }
  return t;
}
function V0(o, t) {
  let e;
  if (o === null) {
    if (!Ms.has(t))
      return;
    e = Ms.get(t);
  } else
    Ms.set(t, o), e = o;
  for (const [i, r] of Object.entries(e))
    o === null ? t.style.removeProperty(`--${i}`) : t.style.setProperty(`--${i}`, r.toString());
}
const { userAgent: j0 } = navigator, W0 = /\bAppleWebKit\/[\d+\.]+\b/.test(j0);
function Ca(o) {
  if (!W0)
    return;
  const t = "visibility", e = "hidden", i = o.style.getPropertyValue(t);
  o.style.setProperty(t, e), Z.process(), o.style.setProperty(t, i);
}
globalThis.Fluent = { ...globalThis.Fluent, setTheme: M0 };
const _e = [], Qs = [], q0 = globalThis.requestAnimationFrame;
let Pn = !0;
function X0() {
  if (Qs.length)
    throw Qs.shift();
}
function U0(o) {
  try {
    o.call();
  } catch (t) {
    if (Pn)
      Qs.push(t), setTimeout(X0, 0);
    else
      throw _e.length = 0, t;
  }
}
function tn() {
  let t = 0;
  for (; t < _e.length; )
    if (U0(_e[t]), t++, t > 1024) {
      for (let e = 0, i = _e.length - t; e < i; e++)
        _e[e] = _e[e + t];
      _e.length -= t, t = 0;
    }
  _e.length = 0;
}
function za(o) {
  _e.push(o), _e.length < 2 && (Pn ? q0(tn) : tn());
}
const G0 = Object.freeze({
  enqueue: za,
  next: () => new Promise(za),
  process: tn,
  setMode: (o) => Pn = o
});
let Y0 = 0;
function Ed(o = "id-") {
  const t = `${o}${Y0++}`;
  return document.getElementById(t) ? Ed(o) : t;
}
const K0 = "adoptedStyleSheets" in document, Z0 = "CSSScopeRule" in window, Ba = /* @__PURE__ */ new WeakMap(), Ea = /* @__PURE__ */ new Map(), _i = /* @__PURE__ */ new WeakMap(), Is = /* @__PURE__ */ new WeakMap(), pi = new CSSStyleSheet();
function J0(o, t = document) {
  if (!(!t || !ix(t))) {
    if (!K0 || t instanceof HTMLElement && !t.shadowRoot && !Z0) {
      const e = t === document ? document.documentElement : t;
      lx(o, e);
      return;
    }
    [document, document.documentElement, document.body].includes(t) ? rx(o) : sx(o, t);
  }
}
const Q0 = /^[a-zA-Z_-][a-zA-Z0-9_-]*$/;
function tx(o) {
  return Q0.test(o) ? o : "";
}
const ex = /(;|{|}|\/\*|\*\/|@import|url\s*\(|expression\s*\(|javascript:)/i;
function ox(o) {
  return ex.test(o) ? "" : o;
}
function en(o) {
  let t = Ba.get(o);
  return t === void 0 && (t = Object.keys(o).reduce((e, i) => {
    const r = tx(i), s = ox(o[i].toString());
    return r && s ? `${e}--${r}:${s};` : e;
  }, ""), Ba.set(o, t)), t;
}
function ix(o) {
  return [document, document.documentElement].includes(o) || o instanceof HTMLElement && !!o.closest("body");
}
function rx(o) {
  if (o === null) {
    document.adoptedStyleSheets.includes(pi) && pi.replaceSync("");
    return;
  }
  pi.replaceSync(`
    html {
      ${en(o)}
    }
  `), document.adoptedStyleSheets.includes(pi) || document.adoptedStyleSheets.push(pi);
}
function sx(o, t) {
  if (o === null) {
    t.shadowRoot && _i.has(t) ? _i.get(t).replaceSync("") : (delete t.dataset.fluentTheme, Na(t));
    return;
  }
  t.shadowRoot ? nx(t).replaceSync(`
      :host {
        ${en(o)}
      }
    `) : (t.dataset.fluentTheme = ax(en(o)), Na(t));
}
function nx(o) {
  if (!_i.has(o)) {
    const t = new CSSStyleSheet();
    _i.set(o, t), o.shadowRoot?.adoptedStyleSheets.push(t);
  }
  return _i.get(o);
}
function ax(o) {
  let t = Ea.get(o);
  if (t === void 0) {
    t = Ed("fluent-theme-");
    const e = new CSSStyleSheet();
    Ea.set(o, t), e.replaceSync(`
      @scope ([data-fluent-theme="${t}"]) {
        :scope {
          ${o}
        }
      }
    `), document.adoptedStyleSheets.push(e);
  }
  return t;
}
function lx(o, t) {
  let e;
  if (o === null) {
    if (!Is.has(t))
      return;
    e = Is.get(t);
  } else
    Is.set(t, o), e = o;
  for (const [i, r] of Object.entries(e))
    o === null ? t.style.removeProperty(`--${i}`) : t.style.setProperty(`--${i}`, r.toString());
}
const { userAgent: dx } = navigator, cx = /\bAppleWebKit\/[\d+\.]+\b/.test(dx);
function Na(o) {
  if (!cx)
    return;
  const t = "visibility", e = "hidden", i = o.style.getPropertyValue(t);
  o.style.setProperty(t, e), G0.process(), o.style.setProperty(t, i);
}
const u = {
  2: "#050505",
  4: "#0a0a0a",
  6: "#0f0f0f",
  8: "#141414",
  10: "#1a1a1a",
  12: "#1f1f1f",
  14: "#242424",
  16: "#292929",
  18: "#2e2e2e",
  20: "#333333",
  22: "#383838",
  24: "#3d3d3d",
  26: "#424242",
  30: "#4d4d4d",
  32: "#525252",
  34: "#575757",
  36: "#5c5c5c",
  38: "#616161",
  40: "#666666",
  42: "#6b6b6b",
  44: "#707070",
  46: "#757575",
  60: "#999999",
  68: "#adadad",
  70: "#b3b3b3",
  74: "#bdbdbd",
  78: "#c7c7c7",
  82: "#d1d1d1",
  84: "#d6d6d6",
  86: "#dbdbdb",
  88: "#e0e0e0",
  90: "#e6e6e6",
  92: "#ebebeb",
  94: "#f0f0f0",
  96: "#f5f5f5",
  98: "#fafafa",
  99: "#fcfcfc"
}, Bt = {
  5: "rgba(255, 255, 255, 0.05)",
  10: "rgba(255, 255, 255, 0.1)",
  20: "rgba(255, 255, 255, 0.2)",
  40: "rgba(255, 255, 255, 0.4)",
  50: "rgba(255, 255, 255, 0.5)",
  60: "rgba(255, 255, 255, 0.6)",
  70: "rgba(255, 255, 255, 0.7)",
  80: "rgba(255, 255, 255, 0.8)"
}, le = {
  5: "rgba(0, 0, 0, 0.05)",
  10: "rgba(0, 0, 0, 0.1)",
  20: "rgba(0, 0, 0, 0.2)",
  30: "rgba(0, 0, 0, 0.3)",
  40: "rgba(0, 0, 0, 0.4)",
  50: "rgba(0, 0, 0, 0.5)"
}, hx = {
  50: "rgba(26, 26, 26, 0.5)"
}, ux = {
  70: "rgba(31, 31, 31, 0.7)"
}, Ma = {
  50: "rgba(36, 36, 36, 0.5)",
  80: "rgba(36, 36, 36, 0.8)"
}, B = "#ffffff", fr = "#000000", px = {
  shade50: "#130204",
  shade40: "#230308",
  shade30: "#420610",
  shade20: "#590815",
  shade10: "#690a19",
  primary: "#750b1c",
  tint10: "#861b2c",
  tint20: "#962f3f",
  tint30: "#ac4f5e",
  tint40: "#d69ca5",
  tint50: "#e9c7cd",
  tint60: "#f9f0f2"
}, Nd = {
  shade50: "#200205",
  shade40: "#3b0509",
  shade30: "#6e0811",
  shade20: "#960b18",
  shade10: "#b10e1c",
  primary: "#c50f1f",
  tint10: "#cc2635",
  tint20: "#d33f4c",
  tint30: "#dc626d",
  tint40: "#eeacb2",
  tint50: "#f6d1d5",
  tint60: "#fdf3f4"
}, fx = {
  shade50: "#210809",
  shade40: "#3f1011",
  shade30: "#751d1f",
  shade20: "#9f282b",
  shade10: "#bc2f32",
  primary: "#d13438",
  tint10: "#d7494c",
  tint20: "#dc5e62",
  tint30: "#e37d80",
  tint40: "#f1bbbc",
  tint50: "#f8dadb",
  tint60: "#fdf6f6"
}, gx = {
  shade50: "#230900",
  shade40: "#411200",
  shade30: "#7a2101",
  shade20: "#a62d01",
  shade10: "#c43501",
  primary: "#da3b01",
  tint10: "#de501c",
  tint20: "#e36537",
  tint30: "#e9835e",
  tint40: "#f4bfab",
  tint50: "#f9dcd1",
  tint60: "#fdf6f3"
}, mx = {
  shade50: "#200d03",
  shade40: "#3d1805",
  shade30: "#712d09",
  shade20: "#9a3d0c",
  shade10: "#b6480e",
  primary: "#ca5010",
  tint10: "#d06228",
  tint20: "#d77440",
  tint30: "#df8e64",
  tint40: "#efc4ad",
  tint50: "#f7dfd2",
  tint60: "#fdf7f4"
}, bx = {
  shade50: "#271002",
  shade40: "#4a1e04",
  shade30: "#8a3707",
  shade20: "#bc4b09",
  shade10: "#de590b",
  primary: "#f7630c",
  tint10: "#f87528",
  tint20: "#f98845",
  tint30: "#faa06b",
  tint40: "#fdcfb4",
  tint50: "#fee5d7",
  tint60: "#fff9f5"
}, vx = {
  shade50: "#291600",
  shade40: "#4d2a00",
  shade30: "#8f4e00",
  shade20: "#c26a00",
  shade10: "#e67e00",
  primary: "#ff8c00",
  tint10: "#ff9a1f",
  tint20: "#ffa83d",
  tint30: "#ffba66",
  tint40: "#ffddb3",
  tint50: "#ffedd6",
  tint60: "#fffaf5"
}, xx = {
  shade50: "#251a00",
  shade40: "#463100",
  shade30: "#835b00",
  shade20: "#b27c00",
  shade10: "#d39300",
  primary: "#eaa300",
  tint10: "#edad1c",
  tint20: "#efb839",
  tint30: "#f2c661",
  tint40: "#f9e2ae",
  tint50: "#fcefd3",
  tint60: "#fefbf4"
}, yx = {
  shade50: "#282400",
  shade40: "#4c4400",
  shade30: "#817400",
  shade20: "#c0ad00",
  shade10: "#e4cc00",
  primary: "#fde300",
  tint10: "#fde61e",
  tint20: "#fdea3d",
  tint30: "#feee66",
  tint40: "#fef7b2",
  tint50: "#fffad6",
  tint60: "#fffef5"
}, $x = {
  shade50: "#1f1900",
  shade40: "#3a2f00",
  shade30: "#6c5700",
  shade20: "#937700",
  shade10: "#ae8c00",
  primary: "#c19c00",
  tint10: "#c8a718",
  tint20: "#d0b232",
  tint30: "#dac157",
  tint40: "#ecdfa5",
  tint50: "#f5eece",
  tint60: "#fdfbf2"
}, kx = {
  shade50: "#181202",
  shade40: "#2e2103",
  shade30: "#553e06",
  shade20: "#745408",
  shade10: "#89640a",
  primary: "#986f0b",
  tint10: "#a47d1e",
  tint20: "#b18c34",
  tint30: "#c1a256",
  tint40: "#e0cea2",
  tint50: "#efe4cb",
  tint60: "#fbf8f2"
}, wx = {
  shade50: "#170e07",
  shade40: "#2b1a0e",
  shade30: "#50301a",
  shade20: "#6c4123",
  shade10: "#804d29",
  primary: "#8e562e",
  tint10: "#9c663f",
  tint20: "#a97652",
  tint30: "#bb8f6f",
  tint40: "#ddc3b0",
  tint50: "#edded3",
  tint60: "#faf7f4"
}, Sx = {
  shade50: "#0c1501",
  shade40: "#162702",
  shade30: "#294903",
  shade20: "#376304",
  shade10: "#427505",
  primary: "#498205",
  tint10: "#599116",
  tint20: "#6ba02b",
  tint30: "#85b44c",
  tint40: "#bdd99b",
  tint50: "#dbebc7",
  tint60: "#f6faf0"
}, _x = {
  shade50: "#002111",
  shade40: "#003d20",
  shade30: "#00723b",
  shade20: "#009b51",
  shade10: "#00b85f",
  primary: "#00cc6a",
  tint10: "#19d279",
  tint20: "#34d889",
  tint30: "#5ae0a0",
  tint40: "#a8f0cd",
  tint50: "#cff7e4",
  tint60: "#f3fdf8"
}, Ax = {
  shade50: "#031a02",
  shade40: "#063004",
  shade30: "#0b5a08",
  shade20: "#0e7a0b",
  shade10: "#11910d",
  primary: "#13a10e",
  tint10: "#27ac22",
  tint20: "#3db838",
  tint30: "#5ec75a",
  tint40: "#a7e3a5",
  tint50: "#cef0cd",
  tint60: "#f2fbf2"
}, Md = {
  shade50: "#031403",
  shade40: "#052505",
  shade30: "#094509",
  shade20: "#0c5e0c",
  shade10: "#0e700e",
  primary: "#107c10",
  tint10: "#218c21",
  tint20: "#359b35",
  tint30: "#54b054",
  tint40: "#9fd89f",
  tint50: "#c9eac9",
  tint60: "#f1faf1"
}, Cx = {
  shade50: "#021102",
  shade40: "#032003",
  shade30: "#063b06",
  shade20: "#085108",
  shade10: "#0a5f0a",
  primary: "#0b6a0b",
  tint10: "#1a7c1a",
  tint20: "#2d8e2d",
  tint30: "#4da64d",
  tint40: "#9ad29a",
  tint50: "#c6e7c6",
  tint60: "#f0f9f0"
}, zx = {
  shade50: "#001d1f",
  shade40: "#00373a",
  shade30: "#00666d",
  shade20: "#008b94",
  shade10: "#00a5af",
  primary: "#00b7c3",
  tint10: "#18bfca",
  tint20: "#32c8d1",
  tint30: "#58d3db",
  tint40: "#a6e9ed",
  tint50: "#cef3f5",
  tint60: "#f2fcfd"
}, Bx = {
  shade50: "#001516",
  shade40: "#012728",
  shade30: "#02494c",
  shade20: "#026467",
  shade10: "#037679",
  primary: "#038387",
  tint10: "#159195",
  tint20: "#2aa0a4",
  tint30: "#4cb4b7",
  tint40: "#9bd9db",
  tint50: "#c7ebec",
  tint60: "#f0fafa"
}, Ex = {
  shade50: "#000f12",
  shade40: "#001b22",
  shade30: "#00333f",
  shade20: "#004555",
  shade10: "#005265",
  primary: "#005b70",
  tint10: "#0f6c81",
  tint20: "#237d92",
  tint30: "#4496a9",
  tint40: "#94c8d4",
  tint50: "#c3e1e8",
  tint60: "#eff7f9"
}, Nx = {
  shade50: "#001322",
  shade40: "#002440",
  shade30: "#004377",
  shade20: "#005ba1",
  shade10: "#006cbf",
  primary: "#0078d4",
  tint10: "#1a86d9",
  tint20: "#3595de",
  tint30: "#5caae5",
  tint40: "#a9d3f2",
  tint50: "#d0e7f8",
  tint60: "#f3f9fd"
}, Mx = {
  shade50: "#000c16",
  shade40: "#00172a",
  shade30: "#002c4e",
  shade20: "#003b6a",
  shade10: "#00467e",
  primary: "#004e8c",
  tint10: "#125e9a",
  tint20: "#286fa8",
  tint30: "#4a89ba",
  tint40: "#9abfdc",
  tint50: "#c7dced",
  tint60: "#f0f6fa"
}, Ix = {
  shade50: "#0d1126",
  shade40: "#182047",
  shade30: "#2c3c85",
  shade20: "#3c51b4",
  shade10: "#4760d5",
  primary: "#4f6bed",
  tint10: "#637cef",
  tint20: "#778df1",
  tint30: "#93a4f4",
  tint40: "#c8d1fa",
  tint50: "#e1e6fc",
  tint60: "#f7f9fe"
}, Px = {
  shade50: "#00061d",
  shade40: "#000c36",
  shade30: "#001665",
  shade20: "#001e89",
  shade10: "#0023a2",
  primary: "#0027b4",
  tint10: "#173bbd",
  tint20: "#3050c6",
  tint30: "#546fd2",
  tint40: "#a3b2e8",
  tint50: "#ccd5f3",
  tint60: "#f2f4fc"
}, Tx = {
  shade50: "#120f25",
  shade40: "#221d46",
  shade30: "#3f3682",
  shade20: "#5649b0",
  shade10: "#6656d1",
  primary: "#7160e8",
  tint10: "#8172eb",
  tint20: "#9184ee",
  tint30: "#a79cf1",
  tint40: "#d2ccf8",
  tint50: "#e7e4fb",
  tint60: "#f9f8fe"
}, Lx = {
  shade50: "#0f0717",
  shade40: "#1c0e2b",
  shade30: "#341a51",
  shade20: "#46236e",
  shade10: "#532982",
  primary: "#5c2e91",
  tint10: "#6b3f9e",
  tint20: "#7c52ab",
  tint30: "#9470bd",
  tint40: "#c6b1de",
  tint50: "#e0d3ed",
  tint60: "#f7f4fb"
}, Fx = {
  shade50: "#160418",
  shade40: "#29072e",
  shade30: "#4c0d55",
  shade20: "#671174",
  shade10: "#7a1589",
  primary: "#881798",
  tint10: "#952aa4",
  tint20: "#a33fb1",
  tint30: "#b55fc1",
  tint40: "#d9a7e0",
  tint50: "#eaceef",
  tint60: "#faf2fb"
}, Hx = {
  shade50: "#1f091d",
  shade40: "#3a1136",
  shade30: "#6d2064",
  shade20: "#932b88",
  shade10: "#af33a1",
  primary: "#c239b3",
  tint10: "#c94cbc",
  tint20: "#d161c4",
  tint30: "#da7ed0",
  tint40: "#edbbe7",
  tint50: "#f5daf2",
  tint60: "#fdf5fc"
}, Ox = {
  shade50: "#1c0b1f",
  shade40: "#35153a",
  shade30: "#63276d",
  shade20: "#863593",
  shade10: "#9f3faf",
  primary: "#b146c2",
  tint10: "#ba58c9",
  tint20: "#c36bd1",
  tint30: "#cf87da",
  tint40: "#e6bfed",
  tint50: "#f2dcf5",
  tint60: "#fcf6fd"
}, Rx = {
  shade50: "#24091b",
  shade40: "#441232",
  shade30: "#80215d",
  shade20: "#ad2d7e",
  shade10: "#cd3595",
  primary: "#e43ba6",
  tint10: "#e750b0",
  tint20: "#ea66ba",
  tint30: "#ef85c8",
  tint40: "#f7c0e3",
  tint50: "#fbddf0",
  tint60: "#fef6fb"
}, Dx = {
  shade50: "#1f0013",
  shade40: "#390024",
  shade30: "#6b0043",
  shade20: "#91005a",
  shade10: "#ac006b",
  primary: "#bf0077",
  tint10: "#c71885",
  tint20: "#ce3293",
  tint30: "#d957a8",
  tint40: "#eca5d1",
  tint50: "#f5cee6",
  tint60: "#fcf2f9"
}, Vx = {
  shade50: "#13000c",
  shade40: "#240017",
  shade30: "#43002b",
  shade20: "#5a003b",
  shade10: "#6b0045",
  primary: "#77004d",
  tint10: "#87105d",
  tint20: "#98246f",
  tint30: "#ad4589",
  tint40: "#d696c0",
  tint50: "#e9c4dc",
  tint60: "#faf0f6"
}, jx = {
  shade50: "#141313",
  shade40: "#252323",
  shade30: "#444241",
  shade20: "#5d5958",
  shade10: "#6e6968",
  primary: "#7a7574",
  tint10: "#8a8584",
  tint20: "#9a9594",
  tint30: "#afabaa",
  tint40: "#d7d4d4",
  tint50: "#eae8e8",
  tint60: "#faf9f9"
}, Wx = {
  shade50: "#0f0e0e",
  shade40: "#1c1b1a",
  shade30: "#343231",
  shade20: "#474443",
  shade10: "#54514f",
  primary: "#5d5a58",
  tint10: "#706d6b",
  tint20: "#84817e",
  tint30: "#9e9b99",
  tint40: "#cecccb",
  tint50: "#e5e4e3",
  tint60: "#f8f8f8"
}, qx = {
  shade50: "#111314",
  shade40: "#1f2426",
  shade30: "#3b4447",
  shade20: "#505c60",
  shade10: "#5f6d71",
  primary: "#69797e",
  tint10: "#79898d",
  tint20: "#89989d",
  tint30: "#a0adb2",
  tint40: "#cdd6d8",
  tint50: "#e4e9ea",
  tint60: "#f8f9fa"
}, Xx = {
  shade50: "#090a0b",
  shade40: "#111315",
  shade30: "#202427",
  shade20: "#2b3135",
  shade10: "#333a3f",
  primary: "#394146",
  tint10: "#4d565c",
  tint20: "#626c72",
  tint30: "#808a90",
  tint40: "#bcc3c7",
  tint50: "#dbdfe1",
  tint60: "#f6f7f8"
}, R = {
  red: fx,
  green: Md,
  darkOrange: gx,
  yellow: yx,
  berry: Hx,
  lightGreen: Ax,
  marigold: xx
}, Ze = {
  darkRed: px,
  cranberry: Nd,
  pumpkin: mx,
  peach: vx,
  gold: $x,
  brass: kx,
  brown: wx,
  forest: Sx,
  seafoam: _x,
  darkGreen: Cx,
  lightTeal: zx,
  teal: Bx,
  steel: Ex,
  blue: Nx,
  royalBlue: Mx,
  cornflower: Ix,
  navy: Px,
  lavender: Tx,
  purple: Lx,
  grape: Fx,
  lilac: Ox,
  pink: Rx,
  magenta: Dx,
  plum: Vx,
  beige: jx,
  mink: Wx,
  platinum: qx,
  anchor: Xx
}, H = {
  cranberry: Nd,
  green: Md,
  orange: bx
}, Id = [
  "red",
  "green",
  "darkOrange",
  "yellow",
  "berry",
  "lightGreen",
  "marigold"
], Pd = [
  "darkRed",
  "cranberry",
  "pumpkin",
  "peach",
  "gold",
  "brass",
  "brown",
  "forest",
  "seafoam",
  "darkGreen",
  "lightTeal",
  "teal",
  "steel",
  "blue",
  "royalBlue",
  "cornflower",
  "navy",
  "lavender",
  "purple",
  "grape",
  "lilac",
  "pink",
  "magenta",
  "plum",
  "beige",
  "mink",
  "platinum",
  "anchor"
], Zt = {
  success: "green",
  warning: "orange",
  danger: "cranberry"
}, tr = Id.reduce((o, t) => {
  const e = t.slice(0, 1).toUpperCase() + t.slice(1), i = {
    [`colorPalette${e}Background1`]: R[t].tint60,
    [`colorPalette${e}Background2`]: R[t].tint40,
    [`colorPalette${e}Background3`]: R[t].primary,
    [`colorPalette${e}Foreground1`]: R[t].shade10,
    [`colorPalette${e}Foreground2`]: R[t].shade30,
    [`colorPalette${e}Foreground3`]: R[t].primary,
    [`colorPalette${e}BorderActive`]: R[t].primary,
    [`colorPalette${e}Border1`]: R[t].tint40,
    [`colorPalette${e}Border2`]: R[t].primary
  };
  return Object.assign(o, i);
}, {});
tr.colorPaletteYellowForeground1 = R.yellow.shade30;
tr.colorPaletteRedForegroundInverted = R.red.tint20;
tr.colorPaletteGreenForegroundInverted = R.green.tint20;
tr.colorPaletteYellowForegroundInverted = R.yellow.tint40;
const Ux = Pd.reduce((o, t) => {
  const e = t.slice(0, 1).toUpperCase() + t.slice(1), i = {
    [`colorPalette${e}Background2`]: Ze[t].tint40,
    [`colorPalette${e}Foreground2`]: Ze[t].shade30,
    [`colorPalette${e}BorderActive`]: Ze[t].primary
  };
  return Object.assign(o, i);
}, {}), Gx = {
  ...tr,
  ...Ux
}, ri = Object.entries(Zt).reduce((o, [t, e]) => {
  const i = t.slice(0, 1).toUpperCase() + t.slice(1), r = {
    [`colorStatus${i}Background1`]: H[e].tint60,
    [`colorStatus${i}Background2`]: H[e].tint40,
    [`colorStatus${i}Background3`]: H[e].primary,
    [`colorStatus${i}Foreground1`]: H[e].shade10,
    [`colorStatus${i}Foreground2`]: H[e].shade30,
    [`colorStatus${i}Foreground3`]: H[e].primary,
    [`colorStatus${i}ForegroundInverted`]: H[e].tint30,
    [`colorStatus${i}BorderActive`]: H[e].primary,
    [`colorStatus${i}Border1`]: H[e].tint40,
    [`colorStatus${i}Border2`]: H[e].primary
  };
  return Object.assign(o, r);
}, {});
ri.colorStatusDangerBackground3Hover = H[Zt.danger].shade10;
ri.colorStatusDangerBackground3Pressed = H[Zt.danger].shade20;
ri.colorStatusWarningForeground1 = H[Zt.warning].shade20;
ri.colorStatusWarningForeground3 = H[Zt.warning].shade20;
ri.colorStatusWarningBorder2 = H[Zt.warning].shade20;
const Yx = (o) => ({
  colorNeutralForeground1: u[14],
  colorNeutralForeground1Hover: u[14],
  colorNeutralForeground1Pressed: u[14],
  colorNeutralForeground1Selected: u[14],
  colorNeutralForeground2: u[26],
  colorNeutralForeground2Hover: u[14],
  colorNeutralForeground2Pressed: u[14],
  colorNeutralForeground2Selected: u[14],
  colorNeutralForeground2BrandHover: o[80],
  colorNeutralForeground2BrandPressed: o[70],
  colorNeutralForeground2BrandSelected: o[80],
  colorNeutralForeground3: u[38],
  colorNeutralForeground3Hover: u[26],
  colorNeutralForeground3Pressed: u[26],
  colorNeutralForeground3Selected: u[26],
  colorNeutralForeground3BrandHover: o[80],
  colorNeutralForeground3BrandPressed: o[70],
  colorNeutralForeground3BrandSelected: o[80],
  colorNeutralForeground4: u[44],
  colorNeutralForeground5: u[38],
  colorNeutralForeground5Hover: u[14],
  colorNeutralForeground5Pressed: u[14],
  colorNeutralForeground5Selected: u[14],
  colorNeutralForegroundDisabled: u[74],
  colorNeutralForegroundInvertedDisabled: Bt[40],
  colorBrandForegroundLink: o[70],
  colorBrandForegroundLinkHover: o[60],
  colorBrandForegroundLinkPressed: o[40],
  colorBrandForegroundLinkSelected: o[70],
  colorNeutralForeground2Link: u[26],
  colorNeutralForeground2LinkHover: u[14],
  colorNeutralForeground2LinkPressed: u[14],
  colorNeutralForeground2LinkSelected: u[14],
  colorCompoundBrandForeground1: o[80],
  colorCompoundBrandForeground1Hover: o[70],
  colorCompoundBrandForeground1Pressed: o[60],
  colorBrandForeground1: o[80],
  colorBrandForeground2: o[70],
  colorBrandForeground2Hover: o[60],
  colorBrandForeground2Pressed: o[30],
  colorNeutralForeground1Static: u[14],
  colorNeutralForegroundStaticInverted: B,
  colorNeutralForegroundInverted: B,
  colorNeutralForegroundInvertedHover: B,
  colorNeutralForegroundInvertedPressed: B,
  colorNeutralForegroundInvertedSelected: B,
  colorNeutralForegroundInverted2: B,
  colorNeutralForegroundOnBrand: B,
  colorNeutralForegroundInvertedLink: B,
  colorNeutralForegroundInvertedLinkHover: B,
  colorNeutralForegroundInvertedLinkPressed: B,
  colorNeutralForegroundInvertedLinkSelected: B,
  colorBrandForegroundInverted: o[100],
  colorBrandForegroundInvertedHover: o[110],
  colorBrandForegroundInvertedPressed: o[100],
  colorBrandForegroundOnLight: o[80],
  colorBrandForegroundOnLightHover: o[70],
  colorBrandForegroundOnLightPressed: o[50],
  colorBrandForegroundOnLightSelected: o[60],
  colorNeutralBackground1: B,
  colorNeutralBackground1Hover: u[96],
  colorNeutralBackground1Pressed: u[88],
  colorNeutralBackground1Selected: u[92],
  colorNeutralBackground2: u[98],
  colorNeutralBackground2Hover: u[94],
  colorNeutralBackground2Pressed: u[86],
  colorNeutralBackground2Selected: u[90],
  colorNeutralBackground3: u[96],
  colorNeutralBackground3Hover: u[92],
  colorNeutralBackground3Pressed: u[84],
  colorNeutralBackground3Selected: u[88],
  colorNeutralBackground4: u[94],
  colorNeutralBackground4Hover: u[98],
  colorNeutralBackground4Pressed: u[96],
  colorNeutralBackground4Selected: B,
  colorNeutralBackground5: u[92],
  colorNeutralBackground5Hover: u[96],
  colorNeutralBackground5Pressed: u[94],
  colorNeutralBackground5Selected: u[98],
  colorNeutralBackground6: u[90],
  colorNeutralBackground7: "#00000000",
  colorNeutralBackground7Hover: u[92],
  colorNeutralBackground7Pressed: u[84],
  colorNeutralBackground7Selected: "#00000000",
  colorNeutralBackground8: u[99],
  colorNeutralBackgroundInverted: u[16],
  colorNeutralBackgroundInvertedHover: u[24],
  colorNeutralBackgroundInvertedPressed: u[12],
  colorNeutralBackgroundInvertedSelected: u[22],
  colorNeutralBackgroundStatic: u[20],
  colorNeutralBackgroundAlpha: Bt[50],
  colorNeutralBackgroundAlpha2: Bt[80],
  colorSubtleBackground: "transparent",
  colorSubtleBackgroundHover: u[96],
  colorSubtleBackgroundPressed: u[88],
  colorSubtleBackgroundSelected: u[92],
  colorSubtleBackgroundLightAlphaHover: Bt[70],
  colorSubtleBackgroundLightAlphaPressed: Bt[50],
  colorSubtleBackgroundLightAlphaSelected: "transparent",
  colorSubtleBackgroundInverted: "transparent",
  colorSubtleBackgroundInvertedHover: le[10],
  colorSubtleBackgroundInvertedPressed: le[30],
  colorSubtleBackgroundInvertedSelected: le[20],
  colorTransparentBackground: "transparent",
  colorTransparentBackgroundHover: "transparent",
  colorTransparentBackgroundPressed: "transparent",
  colorTransparentBackgroundSelected: "transparent",
  colorNeutralBackgroundDisabled: u[94],
  colorNeutralBackgroundDisabled2: B,
  colorNeutralBackgroundInvertedDisabled: Bt[10],
  colorNeutralStencil1: u[90],
  colorNeutralStencil2: u[98],
  colorNeutralStencil1Alpha: le[10],
  colorNeutralStencil2Alpha: le[5],
  colorBackgroundOverlay: le[40],
  colorScrollbarOverlay: le[50],
  colorBrandBackground: o[80],
  colorBrandBackgroundHover: o[70],
  colorBrandBackgroundPressed: o[40],
  colorBrandBackgroundSelected: o[60],
  colorCompoundBrandBackground: o[80],
  colorCompoundBrandBackgroundHover: o[70],
  colorCompoundBrandBackgroundPressed: o[60],
  colorBrandBackgroundStatic: o[80],
  colorBrandBackground2: o[160],
  colorBrandBackground2Hover: o[150],
  colorBrandBackground2Pressed: o[130],
  colorBrandBackground3Static: o[60],
  colorBrandBackground4Static: o[40],
  colorBrandBackgroundInverted: B,
  colorBrandBackgroundInvertedHover: o[160],
  colorBrandBackgroundInvertedPressed: o[140],
  colorBrandBackgroundInvertedSelected: o[150],
  colorNeutralCardBackground: u[98],
  colorNeutralCardBackgroundHover: B,
  colorNeutralCardBackgroundPressed: u[96],
  colorNeutralCardBackgroundSelected: u[92],
  colorNeutralCardBackgroundDisabled: u[94],
  colorNeutralStrokeAccessible: u[38],
  colorNeutralStrokeAccessibleHover: u[34],
  colorNeutralStrokeAccessiblePressed: u[30],
  colorNeutralStrokeAccessibleSelected: o[80],
  colorNeutralStroke1: u[82],
  colorNeutralStroke1Hover: u[78],
  colorNeutralStroke1Pressed: u[70],
  colorNeutralStroke1Selected: u[74],
  colorNeutralStroke2: u[88],
  colorNeutralStroke3: u[94],
  colorNeutralStroke4: u[92],
  colorNeutralStroke4Hover: u[88],
  colorNeutralStroke4Pressed: u[84],
  colorNeutralStroke4Selected: u[92],
  colorNeutralStrokeSubtle: u[88],
  colorNeutralStrokeOnBrand: B,
  colorNeutralStrokeOnBrand2: B,
  colorNeutralStrokeOnBrand2Hover: B,
  colorNeutralStrokeOnBrand2Pressed: B,
  colorNeutralStrokeOnBrand2Selected: B,
  colorBrandStroke1: o[80],
  colorBrandStroke2: o[140],
  colorBrandStroke2Hover: o[120],
  colorBrandStroke2Pressed: o[80],
  colorBrandStroke2Contrast: o[140],
  colorCompoundBrandStroke: o[80],
  colorCompoundBrandStrokeHover: o[70],
  colorCompoundBrandStrokePressed: o[60],
  colorNeutralStrokeDisabled: u[88],
  colorNeutralStrokeDisabled2: u[92],
  colorNeutralStrokeInvertedDisabled: Bt[40],
  colorTransparentStroke: "transparent",
  colorTransparentStrokeInteractive: "transparent",
  colorTransparentStrokeDisabled: "transparent",
  colorNeutralStrokeAlpha: le[5],
  colorNeutralStrokeAlpha2: Bt[20],
  colorStrokeFocus1: B,
  colorStrokeFocus2: fr,
  colorNeutralShadowAmbient: "rgba(0,0,0,0.12)",
  colorNeutralShadowKey: "rgba(0,0,0,0.14)",
  colorNeutralShadowAmbientLighter: "rgba(0,0,0,0.06)",
  colorNeutralShadowKeyLighter: "rgba(0,0,0,0.07)",
  colorNeutralShadowAmbientDarker: "rgba(0,0,0,0.20)",
  colorNeutralShadowKeyDarker: "rgba(0,0,0,0.24)",
  colorBrandShadowAmbient: "rgba(0,0,0,0.30)",
  colorBrandShadowKey: "rgba(0,0,0,0.25)"
}), Td = {
  borderRadiusNone: "0",
  borderRadiusSmall: "2px",
  borderRadiusMedium: "4px",
  borderRadiusLarge: "6px",
  borderRadiusXLarge: "8px",
  borderRadius2XLarge: "12px",
  borderRadius3XLarge: "16px",
  borderRadius4XLarge: "24px",
  borderRadius5XLarge: "32px",
  borderRadius6XLarge: "40px",
  borderRadiusCircular: "10000px"
}, Ld = {
  curveAccelerateMax: "cubic-bezier(0.9,0.1,1,0.2)",
  curveAccelerateMid: "cubic-bezier(1,0,1,1)",
  curveAccelerateMin: "cubic-bezier(0.8,0,0.78,1)",
  curveDecelerateMax: "cubic-bezier(0.1,0.9,0.2,1)",
  curveDecelerateMid: "cubic-bezier(0,0,0,1)",
  curveDecelerateMin: "cubic-bezier(0.33,0,0.1,1)",
  curveEasyEaseMax: "cubic-bezier(0.8,0,0.2,1)",
  curveEasyEase: "cubic-bezier(0.33,0,0.67,1)",
  curveLinear: "cubic-bezier(0,0,1,1)"
}, Fd = {
  durationUltraFast: "50ms",
  durationFaster: "100ms",
  durationFast: "150ms",
  durationNormal: "200ms",
  durationGentle: "250ms",
  durationSlow: "300ms",
  durationSlower: "400ms",
  durationUltraSlow: "500ms"
}, Hd = {
  fontSizeBase100: "10px",
  fontSizeBase200: "12px",
  fontSizeBase300: "14px",
  fontSizeBase400: "16px",
  fontSizeBase500: "20px",
  fontSizeBase600: "24px",
  fontSizeHero700: "28px",
  fontSizeHero800: "32px",
  fontSizeHero900: "40px",
  fontSizeHero1000: "68px"
}, Od = {
  lineHeightBase100: "14px",
  lineHeightBase200: "16px",
  lineHeightBase300: "20px",
  lineHeightBase400: "22px",
  lineHeightBase500: "28px",
  lineHeightBase600: "32px",
  lineHeightHero700: "36px",
  lineHeightHero800: "40px",
  lineHeightHero900: "52px",
  lineHeightHero1000: "92px"
}, Rd = {
  fontWeightRegular: 400,
  fontWeightMedium: 500,
  fontWeightSemibold: 600,
  fontWeightBold: 700
}, Dd = {
  fontFamilyBase: "'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif",
  fontFamilyMonospace: "Consolas, 'Courier New', Courier, monospace",
  fontFamilyNumeric: "Bahnschrift, 'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif"
}, nt = {
  none: "0",
  xxs: "2px",
  xs: "4px",
  sNudge: "6px",
  s: "8px",
  mNudge: "10px",
  m: "12px",
  l: "16px",
  xl: "20px",
  xxl: "24px",
  xxxl: "32px"
}, Vd = {
  spacingHorizontalNone: nt.none,
  spacingHorizontalXXS: nt.xxs,
  spacingHorizontalXS: nt.xs,
  spacingHorizontalSNudge: nt.sNudge,
  spacingHorizontalS: nt.s,
  spacingHorizontalMNudge: nt.mNudge,
  spacingHorizontalM: nt.m,
  spacingHorizontalL: nt.l,
  spacingHorizontalXL: nt.xl,
  spacingHorizontalXXL: nt.xxl,
  spacingHorizontalXXXL: nt.xxxl
}, jd = {
  spacingVerticalNone: nt.none,
  spacingVerticalXXS: nt.xxs,
  spacingVerticalXS: nt.xs,
  spacingVerticalSNudge: nt.sNudge,
  spacingVerticalS: nt.s,
  spacingVerticalMNudge: nt.mNudge,
  spacingVerticalM: nt.m,
  spacingVerticalL: nt.l,
  spacingVerticalXL: nt.xl,
  spacingVerticalXXL: nt.xxl,
  spacingVerticalXXXL: nt.xxxl
}, Wd = {
  strokeWidthThin: "1px",
  strokeWidthThick: "2px",
  strokeWidthThicker: "3px",
  strokeWidthThickest: "4px"
};
function Ir(o, t, e = "") {
  return {
    [`shadow2${e}`]: `0 0 2px ${o}, 0 1px 2px ${t}`,
    [`shadow4${e}`]: `0 0 2px ${o}, 0 2px 4px ${t}`,
    [`shadow8${e}`]: `0 0 2px ${o}, 0 4px 8px ${t}`,
    [`shadow16${e}`]: `0 0 2px ${o}, 0 8px 16px ${t}`,
    [`shadow28${e}`]: `0 0 8px ${o}, 0 14px 28px ${t}`,
    [`shadow64${e}`]: `0 0 8px ${o}, 0 32px 64px ${t}`
  };
}
const Kx = (o) => {
  const t = Yx(o);
  return {
    ...Td,
    ...Hd,
    ...Od,
    ...Dd,
    ...Rd,
    ...Wd,
    ...Vd,
    ...jd,
    ...Fd,
    ...Ld,
    ...t,
    ...Gx,
    ...ri,
    ...Ir(t.colorNeutralShadowAmbient, t.colorNeutralShadowKey),
    ...Ir(t.colorBrandShadowAmbient, t.colorBrandShadowKey, "Brand")
  };
}, qd = {
  10: "#061724",
  20: "#082338",
  30: "#0a2e4a",
  40: "#0c3b5e",
  50: "#0e4775",
  60: "#0f548c",
  70: "#115ea3",
  80: "#0f6cbd",
  90: "#2886de",
  100: "#479ef5",
  110: "#62abf5",
  120: "#77b7f7",
  130: "#96c6fa",
  140: "#b4d6fa",
  150: "#cfe4fa",
  160: "#ebf3fc"
}, He = Id.reduce((o, t) => {
  const e = t.slice(0, 1).toUpperCase() + t.slice(1), i = {
    [`colorPalette${e}Background1`]: R[t].shade40,
    [`colorPalette${e}Background2`]: R[t].shade30,
    [`colorPalette${e}Background3`]: R[t].primary,
    [`colorPalette${e}Foreground1`]: R[t].tint30,
    [`colorPalette${e}Foreground2`]: R[t].tint40,
    [`colorPalette${e}Foreground3`]: R[t].tint20,
    [`colorPalette${e}BorderActive`]: R[t].tint30,
    [`colorPalette${e}Border1`]: R[t].primary,
    [`colorPalette${e}Border2`]: R[t].tint20
  };
  return Object.assign(o, i);
}, {});
He.colorPaletteRedForeground3 = R.red.tint30;
He.colorPaletteRedBorder2 = R.red.tint30;
He.colorPaletteGreenForeground3 = R.green.tint40;
He.colorPaletteGreenBorder2 = R.green.tint40;
He.colorPaletteDarkOrangeForeground3 = R.darkOrange.tint30;
He.colorPaletteDarkOrangeBorder2 = R.darkOrange.tint30;
He.colorPaletteRedForegroundInverted = R.red.primary;
He.colorPaletteGreenForegroundInverted = R.green.primary;
He.colorPaletteYellowForegroundInverted = R.yellow.shade30;
const Tn = Pd.reduce((o, t) => {
  const e = t.slice(0, 1).toUpperCase() + t.slice(1), i = {
    [`colorPalette${e}Background2`]: Ze[t].shade30,
    [`colorPalette${e}Foreground2`]: Ze[t].tint40,
    [`colorPalette${e}BorderActive`]: Ze[t].tint30
  };
  return Object.assign(o, i);
}, {});
Tn.colorPaletteDarkRedBackground2 = Ze.darkRed.shade20;
Tn.colorPalettePlumBackground2 = Ze.plum.shade20;
const Zx = {
  ...He,
  ...Tn
}, ao = Object.entries(Zt).reduce((o, [t, e]) => {
  const i = t.slice(0, 1).toUpperCase() + t.slice(1), r = {
    [`colorStatus${i}Background1`]: H[e].shade40,
    [`colorStatus${i}Background2`]: H[e].shade30,
    [`colorStatus${i}Background3`]: H[e].primary,
    [`colorStatus${i}Foreground1`]: H[e].tint30,
    [`colorStatus${i}Foreground2`]: H[e].tint40,
    [`colorStatus${i}Foreground3`]: H[e].tint20,
    [`colorStatus${i}BorderActive`]: H[e].tint30,
    [`colorStatus${i}ForegroundInverted`]: H[e].shade10,
    [`colorStatus${i}Border1`]: H[e].primary,
    [`colorStatus${i}Border2`]: H[e].tint20
  };
  return Object.assign(o, r);
}, {});
ao.colorStatusDangerBackground3Hover = H[Zt.danger].shade10;
ao.colorStatusDangerBackground3Pressed = H[Zt.danger].shade20;
ao.colorStatusDangerForeground3 = H[Zt.danger].tint40;
ao.colorStatusDangerBorder2 = H[Zt.danger].tint30;
ao.colorStatusSuccessForeground3 = H[Zt.success].tint40;
ao.colorStatusSuccessBorder2 = H[Zt.success].tint40;
ao.colorStatusWarningForegroundInverted = H[Zt.warning].shade20;
const Jx = Kx(qd), Qx = (o) => ({
  colorNeutralForeground1: B,
  colorNeutralForeground1Hover: B,
  colorNeutralForeground1Pressed: B,
  colorNeutralForeground1Selected: B,
  colorNeutralForeground2: u[84],
  colorNeutralForeground2Hover: B,
  colorNeutralForeground2Pressed: B,
  colorNeutralForeground2Selected: B,
  colorNeutralForeground2BrandHover: o[100],
  colorNeutralForeground2BrandPressed: o[90],
  colorNeutralForeground2BrandSelected: o[100],
  colorNeutralForeground3: u[68],
  colorNeutralForeground3Hover: u[84],
  colorNeutralForeground3Pressed: u[84],
  colorNeutralForeground3Selected: u[84],
  colorNeutralForeground3BrandHover: o[100],
  colorNeutralForeground3BrandPressed: o[90],
  colorNeutralForeground3BrandSelected: o[100],
  colorNeutralForeground4: u[60],
  colorNeutralForeground5: u[68],
  colorNeutralForeground5Hover: B,
  colorNeutralForeground5Pressed: B,
  colorNeutralForeground5Selected: B,
  colorNeutralForegroundDisabled: u[36],
  colorNeutralForegroundInvertedDisabled: Bt[40],
  colorBrandForegroundLink: o[100],
  colorBrandForegroundLinkHover: o[110],
  colorBrandForegroundLinkPressed: o[90],
  colorBrandForegroundLinkSelected: o[100],
  colorNeutralForeground2Link: u[84],
  colorNeutralForeground2LinkHover: B,
  colorNeutralForeground2LinkPressed: B,
  colorNeutralForeground2LinkSelected: B,
  colorCompoundBrandForeground1: o[100],
  colorCompoundBrandForeground1Hover: o[110],
  colorCompoundBrandForeground1Pressed: o[90],
  colorBrandForeground1: o[100],
  colorBrandForeground2: o[110],
  colorBrandForeground2Hover: o[130],
  colorBrandForeground2Pressed: o[160],
  colorNeutralForeground1Static: u[14],
  colorNeutralForegroundStaticInverted: B,
  colorNeutralForegroundInverted: u[14],
  colorNeutralForegroundInvertedHover: u[14],
  colorNeutralForegroundInvertedPressed: u[14],
  colorNeutralForegroundInvertedSelected: u[14],
  colorNeutralForegroundInverted2: u[14],
  colorNeutralForegroundOnBrand: B,
  colorNeutralForegroundInvertedLink: B,
  colorNeutralForegroundInvertedLinkHover: B,
  colorNeutralForegroundInvertedLinkPressed: B,
  colorNeutralForegroundInvertedLinkSelected: B,
  colorBrandForegroundInverted: o[80],
  colorBrandForegroundInvertedHover: o[70],
  colorBrandForegroundInvertedPressed: o[60],
  colorBrandForegroundOnLight: o[80],
  colorBrandForegroundOnLightHover: o[70],
  colorBrandForegroundOnLightPressed: o[50],
  colorBrandForegroundOnLightSelected: o[60],
  colorNeutralBackground1: u[16],
  colorNeutralBackground1Hover: u[24],
  colorNeutralBackground1Pressed: u[12],
  colorNeutralBackground1Selected: u[22],
  colorNeutralBackground2: u[12],
  colorNeutralBackground2Hover: u[20],
  colorNeutralBackground2Pressed: u[8],
  colorNeutralBackground2Selected: u[18],
  colorNeutralBackground3: u[8],
  colorNeutralBackground3Hover: u[16],
  colorNeutralBackground3Pressed: u[4],
  colorNeutralBackground3Selected: u[14],
  colorNeutralBackground4: u[4],
  colorNeutralBackground4Hover: u[12],
  colorNeutralBackground4Pressed: fr,
  colorNeutralBackground4Selected: u[10],
  colorNeutralBackground5: fr,
  colorNeutralBackground5Hover: u[8],
  colorNeutralBackground5Pressed: u[2],
  colorNeutralBackground5Selected: u[6],
  colorNeutralBackground6: u[20],
  colorNeutralBackground7: "#00000000",
  colorNeutralBackground7Hover: u[10],
  colorNeutralBackground7Pressed: u[4],
  colorNeutralBackground7Selected: "#00000000",
  colorNeutralBackground8: u[16],
  colorNeutralBackgroundInverted: B,
  colorNeutralBackgroundInvertedHover: u[96],
  colorNeutralBackgroundInvertedPressed: u[88],
  colorNeutralBackgroundInvertedSelected: u[92],
  colorNeutralBackgroundStatic: u[24],
  colorNeutralBackgroundAlpha: hx[50],
  colorNeutralBackgroundAlpha2: ux[70],
  colorSubtleBackground: "transparent",
  colorSubtleBackgroundHover: u[22],
  colorSubtleBackgroundPressed: u[18],
  colorSubtleBackgroundSelected: u[20],
  colorSubtleBackgroundLightAlphaHover: Ma[80],
  colorSubtleBackgroundLightAlphaPressed: Ma[50],
  colorSubtleBackgroundLightAlphaSelected: "transparent",
  colorSubtleBackgroundInverted: "transparent",
  colorSubtleBackgroundInvertedHover: le[10],
  colorSubtleBackgroundInvertedPressed: le[30],
  colorSubtleBackgroundInvertedSelected: le[20],
  colorTransparentBackground: "transparent",
  colorTransparentBackgroundHover: "transparent",
  colorTransparentBackgroundPressed: "transparent",
  colorTransparentBackgroundSelected: "transparent",
  colorNeutralBackgroundDisabled: u[8],
  colorNeutralBackgroundDisabled2: u[16],
  colorNeutralBackgroundInvertedDisabled: Bt[10],
  colorNeutralStencil1: u[34],
  colorNeutralStencil2: u[20],
  colorNeutralStencil1Alpha: Bt[10],
  colorNeutralStencil2Alpha: Bt[5],
  colorBackgroundOverlay: le[50],
  colorScrollbarOverlay: Bt[60],
  colorBrandBackground: o[70],
  colorBrandBackgroundHover: o[80],
  colorBrandBackgroundPressed: o[40],
  colorBrandBackgroundSelected: o[60],
  colorCompoundBrandBackground: o[100],
  colorCompoundBrandBackgroundHover: o[110],
  colorCompoundBrandBackgroundPressed: o[90],
  colorBrandBackgroundStatic: o[80],
  colorBrandBackground2: o[20],
  colorBrandBackground2Hover: o[40],
  colorBrandBackground2Pressed: o[10],
  colorBrandBackground3Static: o[60],
  colorBrandBackground4Static: o[40],
  colorBrandBackgroundInverted: B,
  colorBrandBackgroundInvertedHover: o[160],
  colorBrandBackgroundInvertedPressed: o[140],
  colorBrandBackgroundInvertedSelected: o[150],
  colorNeutralCardBackground: u[20],
  colorNeutralCardBackgroundHover: u[24],
  colorNeutralCardBackgroundPressed: u[18],
  colorNeutralCardBackgroundSelected: u[22],
  colorNeutralCardBackgroundDisabled: u[8],
  colorNeutralStrokeAccessible: u[68],
  colorNeutralStrokeAccessibleHover: u[74],
  colorNeutralStrokeAccessiblePressed: u[70],
  colorNeutralStrokeAccessibleSelected: o[100],
  colorNeutralStroke1: u[40],
  colorNeutralStroke1Hover: u[46],
  colorNeutralStroke1Pressed: u[42],
  colorNeutralStroke1Selected: u[44],
  colorNeutralStroke2: u[32],
  colorNeutralStroke3: u[24],
  colorNeutralStroke4: u[24],
  colorNeutralStroke4Hover: u[18],
  colorNeutralStroke4Pressed: u[14],
  colorNeutralStroke4Selected: u[24],
  colorNeutralStrokeSubtle: u[4],
  colorNeutralStrokeOnBrand: u[16],
  colorNeutralStrokeOnBrand2: B,
  colorNeutralStrokeOnBrand2Hover: B,
  colorNeutralStrokeOnBrand2Pressed: B,
  colorNeutralStrokeOnBrand2Selected: B,
  colorBrandStroke1: o[100],
  colorBrandStroke2: o[50],
  colorBrandStroke2Hover: o[50],
  colorBrandStroke2Pressed: o[30],
  colorBrandStroke2Contrast: o[50],
  colorCompoundBrandStroke: o[100],
  colorCompoundBrandStrokeHover: o[110],
  colorCompoundBrandStrokePressed: o[90],
  colorNeutralStrokeDisabled: u[26],
  colorNeutralStrokeDisabled2: u[24],
  colorNeutralStrokeInvertedDisabled: Bt[40],
  colorTransparentStroke: "transparent",
  colorTransparentStrokeInteractive: "transparent",
  colorTransparentStrokeDisabled: "transparent",
  colorNeutralStrokeAlpha: Bt[10],
  colorNeutralStrokeAlpha2: Bt[20],
  colorStrokeFocus1: fr,
  colorStrokeFocus2: B,
  colorNeutralShadowAmbient: "rgba(0,0,0,0.24)",
  colorNeutralShadowKey: "rgba(0,0,0,0.28)",
  colorNeutralShadowAmbientLighter: "rgba(0,0,0,0.12)",
  colorNeutralShadowKeyLighter: "rgba(0,0,0,0.14)",
  colorNeutralShadowAmbientDarker: "rgba(0,0,0,0.40)",
  colorNeutralShadowKeyDarker: "rgba(0,0,0,0.48)",
  colorBrandShadowAmbient: "rgba(0,0,0,0.30)",
  colorBrandShadowKey: "rgba(0,0,0,0.25)"
}), ty = (o) => {
  const t = Qx(o);
  return {
    ...Td,
    ...Hd,
    ...Od,
    ...Dd,
    ...Rd,
    ...Wd,
    ...Vd,
    ...jd,
    ...Fd,
    ...Ld,
    ...t,
    ...Zx,
    ...ao,
    ...Ir(t.colorNeutralShadowAmbient, t.colorNeutralShadowKey),
    ...Ir(t.colorBrandShadowAmbient, t.colorBrandShadowKey, "Brand")
  };
}, ey = ty(qd), gr = "#009faa", Ps = "#FF8C00", oy = [
  "#FFB900",
  "#FF8C00",
  "#F7630C",
  "#E81123",
  "#E74856",
  "#EA005E",
  "#C30052",
  "#E3008C",
  "#BF0077",
  "#C239B3",
  "#9A0089",
  "#0078D7",
  "#0063B1",
  "#0067B8",
  "#005A9E",
  "#3B96D6",
  "#107C10",
  "#00B294",
  "#009faa",
  "#008272",
  "#004B50",
  "#0F6CBD",
  "#5B5FC7",
  "#8764B8"
], on = (o, t = 0, e = 1) => Math.min(e, Math.max(t, o));
function iy(o) {
  let t = String(o || "").trim().replace("#", "");
  return t.length === 3 && (t = t.split("").map((e) => e + e).join("")), /^[0-9a-fA-F]{6}$/.test(t) || (t = "009faa"), {
    r: parseInt(t.slice(0, 2), 16) / 255,
    g: parseInt(t.slice(2, 4), 16) / 255,
    b: parseInt(t.slice(4, 6), 16) / 255
  };
}
function ry({ r: o, g: t, b: e }) {
  const i = (r) => Math.round(on(r) * 255).toString(16).padStart(2, "0");
  return `#${i(o)}${i(t)}${i(e)}`.toUpperCase();
}
function sy(o) {
  const { r: t, g: e, b: i } = iy(o), r = Math.max(t, e, i), s = Math.min(t, e, i), n = r - s;
  let a = 0;
  return n !== 0 && (r === t ? a = (e - i) / n % 6 : r === e ? a = (i - t) / n + 2 : a = (t - e) / n + 4, a *= 60, a < 0 && (a += 360)), { h: a, s: r === 0 ? 0 : n / r, v: r };
}
function Vt(o, t, e) {
  t = on(t), e = on(e);
  const i = e * t, r = i * (1 - Math.abs(o / 60 % 2 - 1)), s = e - i;
  let n = 0, a = 0, d = 0;
  return o < 60 ? [n, a, d] = [i, r, 0] : o < 120 ? [n, a, d] = [r, i, 0] : o < 180 ? [n, a, d] = [0, i, r] : o < 240 ? [n, a, d] = [0, r, i] : o < 300 ? [n, a, d] = [r, 0, i] : [n, a, d] = [i, 0, r], ry({ r: n + s, g: a + s, b: d + s });
}
function Ln(o) {
  const { h: t, s: e, v: i } = sy(o), r = {
    PRIMARY: Vt(t, e * 0.84, 1),
    DARK_1: Vt(t, e * 0.84, 0.9),
    DARK_2: Vt(t, e * 0.84 * 0.977, 0.82),
    DARK_3: Vt(t, e * 0.84 * 0.95, 0.7),
    LIGHT_1: Vt(t, e * 0.84 * 0.92, 1),
    LIGHT_2: Vt(t, e * 0.84 * 0.78, 1),
    LIGHT_3: Vt(t, e * 0.84 * 0.65, 1)
  };
  return { light: {
    PRIMARY: Vt(t, e, i),
    DARK_1: Vt(t, e, i * 0.75),
    DARK_2: Vt(t, e * 1.05, i * 0.5),
    DARK_3: Vt(t, e * 1.1, i * 0.4),
    LIGHT_1: Vt(t, e, Math.min(1, i * 1.05)),
    LIGHT_2: Vt(t, e * 0.75, Math.min(1, i * 1.05)),
    LIGHT_3: Vt(t, e * 0.65, Math.min(1, i * 1.05))
  }, dark: r };
}
const ny = {
  "--mfd-bg": "#f3f3f3",
  "--mfd-bg-elevated": "#ffffff",
  "--mfd-surface": "rgba(255,255,255,0.70)",
  "--mfd-surface-hover": "rgba(249,249,249,0.50)",
  "--mfd-surface-active": "rgba(249,249,249,0.30)",
  "--mfd-surface-strong": "#ffffff",
  "--mfd-border": "rgba(0,0,0,0.073)",
  "--mfd-border-strong": "rgba(0,0,0,0.183)",
  "--mfd-border-subtle": "rgba(0,0,0,0.06)",
  "--mfd-text": "#000000",
  "--mfd-text-secondary": "rgba(0,0,0,0.6063)",
  "--mfd-text-tertiary": "rgba(0,0,0,0.43)",
  "--mfd-text-disabled": "rgba(0,0,0,0.36)",
  "--mfd-menu-bg": "#f9f9f9",
  "--mfd-nav-bg": "#f3f3f3",
  "--mfd-nav-border": "#e5e5e5",
  "--mfd-card-bg": "rgba(255,255,255,0.70)",
  "--mfd-flyout-bg": "#ffffff",
  "--mfd-dialog-bg": "#ffffff",
  "--mfd-dialog-button-bg": "#f3f3f3",
  "--mfd-overlay": "rgba(255,255,255,0.60)",
  "--mfd-hover-color": "rgba(0,0,0,0.06)",
  "--mfd-press-color": "rgba(0,0,0,0.11)",
  "--mfd-shadow-color": "rgba(0,0,0,0.12)",
  "--mfd-info-bg": "rgb(244,244,244)",
  "--mfd-success-bg": "rgb(223,246,221)",
  "--mfd-warning-bg": "rgb(255,244,206)",
  "--mfd-error-bg": "rgb(253,231,233)",
  "--mfd-success-fg": "#0f7b0f",
  "--mfd-warning-fg": "#9d5d00",
  "--mfd-error-fg": "#c42b1c",
  "--mfd-scroll-groove": "transparent",
  "--mfd-scroll-thumb": "rgba(144,147,153,0.3)",
  "--mfd-scroll-thumb-hover": "rgba(144,147,153,0.5)",
  "--mfd-slider-groove": "rgba(0,0,0,0.392)",
  /* 桌面应用外壳 */
  "--mfd-window-bg": "rgba(249,249,249,0.94)",
  "--mfd-window-mica": "rgba(248,248,248,0.76)",
  "--mfd-window-border": "rgba(0,0,0,0.09)",
  "--mfd-window-shadow": "0 10px 28px rgba(0,0,0,0.16), 0 2px 6px rgba(0,0,0,0.08)",
  "--mfd-window-shadow-active": "0 22px 56px rgba(0,0,0,0.26), 0 4px 14px rgba(0,0,0,0.12)",
  "--mfd-taskbar-bg": "rgba(243,243,243,0.84)",
  "--mfd-taskbar-border": "rgba(0,0,0,0.07)",
  "--mfd-taskbar-hover": "rgba(0,0,0,0.06)",
  "--mfd-desktop-label": "#ffffff",
  "--mfd-desktop-veil": "linear-gradient(160deg, rgba(0,0,0,0.16), rgba(0,0,0,0.03) 45%, rgba(0,0,0,0.22))"
}, ay = {
  "--mfd-bg": "#202020",
  "--mfd-bg-elevated": "#2b2b2b",
  "--mfd-surface": "rgba(255,255,255,0.0605)",
  "--mfd-surface-hover": "rgba(255,255,255,0.0837)",
  "--mfd-surface-active": "rgba(255,255,255,0.0326)",
  "--mfd-surface-strong": "#2b2b2b",
  "--mfd-border": "rgba(255,255,255,0.053)",
  "--mfd-border-strong": "rgba(255,255,255,0.08)",
  "--mfd-border-subtle": "rgba(255,255,255,0.04)",
  "--mfd-text": "#ffffff",
  "--mfd-text-secondary": "rgba(255,255,255,0.786)",
  "--mfd-text-tertiary": "rgba(255,255,255,0.60)",
  "--mfd-text-disabled": "rgba(255,255,255,0.3628)",
  "--mfd-menu-bg": "#2b2b2b",
  "--mfd-nav-bg": "#202020",
  "--mfd-nav-border": "#393939",
  "--mfd-card-bg": "rgba(255,255,255,0.0314)",
  "--mfd-flyout-bg": "#2b2b2b",
  "--mfd-dialog-bg": "#2b2b2b",
  "--mfd-dialog-button-bg": "#202020",
  "--mfd-overlay": "rgba(0,0,0,0.60)",
  "--mfd-hover-color": "rgba(255,255,255,0.06)",
  "--mfd-press-color": "rgba(255,255,255,0.03)",
  "--mfd-shadow-color": "rgba(0,0,0,0.45)",
  "--mfd-info-bg": "rgb(39,39,39)",
  "--mfd-success-bg": "rgb(57,61,27)",
  "--mfd-warning-bg": "rgb(67,53,25)",
  "--mfd-error-bg": "rgb(68,39,38)",
  "--mfd-success-fg": "#6ccb5f",
  "--mfd-warning-fg": "#fce100",
  "--mfd-error-fg": "#ff99a4",
  "--mfd-scroll-groove": "transparent",
  "--mfd-scroll-thumb": "rgba(144,147,153,0.4)",
  "--mfd-scroll-thumb-hover": "rgba(144,147,153,0.7)",
  "--mfd-slider-groove": "rgba(255,255,255,0.451)",
  /* 桌面应用外壳 */
  "--mfd-window-bg": "rgba(44,44,44,0.94)",
  "--mfd-window-mica": "rgba(38,38,38,0.76)",
  "--mfd-window-border": "rgba(255,255,255,0.09)",
  "--mfd-window-shadow": "0 10px 28px rgba(0,0,0,0.42), 0 2px 6px rgba(0,0,0,0.30)",
  "--mfd-window-shadow-active": "0 22px 56px rgba(0,0,0,0.58), 0 4px 14px rgba(0,0,0,0.40)",
  "--mfd-taskbar-bg": "rgba(32,32,32,0.84)",
  "--mfd-taskbar-border": "rgba(255,255,255,0.07)",
  "--mfd-taskbar-hover": "rgba(255,255,255,0.08)",
  "--mfd-desktop-label": "#ffffff",
  "--mfd-desktop-veil": "linear-gradient(160deg, rgba(0,0,0,0.30), rgba(0,0,0,0.10) 45%, rgba(0,0,0,0.36))"
}, ly = {
  "--mfd-font": '"Segoe UI", "Microsoft YaHei", "PingFang SC", system-ui, -apple-system, sans-serif',
  "--mfd-font-size": "14px",
  "--mfd-line-height": "1.5",
  "--mfd-radius-xs": "3px",
  "--mfd-radius-sm": "4px",
  "--mfd-radius": "5px",
  "--mfd-radius-md": "6px",
  "--mfd-radius-lg": "9px",
  "--mfd-radius-pill": "999px",
  "--mfd-duration-fast": "120ms",
  "--mfd-duration-normal": "200ms",
  "--mfd-duration-slow": "400ms",
  "--mfd-ease-fast": "cubic-bezier(0, 0, 0, 1)",
  "--mfd-ease-strong": "cubic-bezier(0.13, 1.62, 0, 0.92)",
  "--mfd-ease-soft": "cubic-bezier(1, 0, 1, 1)",
  "--mfd-ease-out": "cubic-bezier(0.1, 0.9, 0.2, 1)",
  "--mfd-shadow-card": "0 5px 38px rgba(0,0,0,0.08)",
  "--mfd-shadow-flyout": "0 8px 35px rgba(0,0,0,0.16)",
  "--mfd-shadow-dialog": "0 10px 60px rgba(0,0,0,0.28)",
  "--mfd-z-popover": "1000",
  "--mfd-z-dialog": "2000",
  "--mfd-z-toast": "3000"
}, xi = typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
function mr(o) {
  return o === "auto" ? xi?.matches ? "dark" : "light" : o === "dark" ? "dark" : "light";
}
let br = "light", Ge = "light", Oe = gr, fi = !1;
function gi() {
  if (typeof document > "u") return;
  const o = document.documentElement, t = mr(Ge);
  br = t;
  const e = t === "dark" ? ay : ny, i = Ln(Oe)[t];
  Object.entries(ly).forEach(([r, s]) => o.style.setProperty(r, s)), Object.entries(e).forEach(([r, s]) => o.style.setProperty(r, s)), o.style.setProperty("--mfd-accent", i.PRIMARY), o.style.setProperty("--mfd-accent-dark-1", i.DARK_1), o.style.setProperty("--mfd-accent-dark-2", i.DARK_2), o.style.setProperty("--mfd-accent-dark-3", i.DARK_3), o.style.setProperty("--mfd-accent-light-1", i.LIGHT_1), o.style.setProperty("--mfd-accent-light-2", i.LIGHT_2), o.style.setProperty("--mfd-accent-light-3", i.LIGHT_3), o.setAttribute("data-mfd-theme", t), o.style.colorScheme = t, document.dispatchEvent(new CustomEvent("mfd-themechange", {
    detail: { mode: t, setting: Ge, accent: Oe }
  }));
}
const Xo = {
  init(o = {}) {
    const t = typeof localStorage < "u" ? localStorage.getItem("mfd-theme") : null, e = typeof localStorage < "u" ? localStorage.getItem("mfd-accent") : null;
    return Ge = o.mode || t || "light", o.accent || e ? (Oe = o.accent || e, fi = !0) : (Oe = mr(Ge) === "dark" ? Ps : gr, fi = !1), gi(), xi && !xi._mfBound && (xi._mfBound = !0, xi.addEventListener?.("change", () => {
      Ge === "auto" && gi();
    })), this;
  },
  setTheme(o) {
    return Ge = o, typeof localStorage < "u" && localStorage.setItem("mfd-theme", o), fi || (Oe = mr(o) === "dark" ? Ps : gr), gi(), this;
  },
  toggle() {
    return this.setTheme(br === "dark" ? "light" : "dark");
  },
  setAccent(o) {
    return Oe = o, fi = !0, typeof localStorage < "u" && localStorage.setItem("mfd-accent", o), gi(), this;
  },
  /** 恢复当前模式的默认主题色，清除用户自定义 */
  resetAccent() {
    return fi = !1, typeof localStorage < "u" && localStorage.removeItem("mfd-accent"), Oe = mr(Ge) === "dark" ? Ps : gr, gi(), this;
  },
  get theme() {
    return br;
  },
  get setting() {
    return Ge;
  },
  get accent() {
    return Oe;
  },
  get palette() {
    return Ln(Oe)[br];
  }
}, dy = {
  colorBrandBackground: "PRIMARY",
  colorBrandBackgroundHover: "LIGHT_1",
  colorBrandBackgroundPressed: "DARK_1",
  colorBrandBackgroundSelected: "LIGHT_2",
  colorBrandBackgroundStatic: "PRIMARY",
  colorBrandBackground2: "LIGHT_2",
  colorBrandBackground2Hover: "LIGHT_1",
  colorBrandBackground2Pressed: "DARK_1",
  colorBrandBackground3Static: "LIGHT_3",
  colorBrandBackground4Static: "LIGHT_3",
  colorCompoundBrandBackground: "PRIMARY",
  colorCompoundBrandBackgroundHover: "LIGHT_1",
  colorCompoundBrandBackgroundPressed: "DARK_1",
  colorCompoundBrandForeground1: "PRIMARY",
  colorCompoundBrandForeground1Hover: "LIGHT_1",
  colorCompoundBrandForeground1Pressed: "DARK_1",
  colorCompoundBrandStroke: "PRIMARY",
  colorCompoundBrandStrokeHover: "LIGHT_1",
  colorCompoundBrandStrokePressed: "DARK_1",
  colorBrandForeground1: "PRIMARY",
  colorBrandForeground2: "PRIMARY",
  colorBrandForeground2Hover: "LIGHT_1",
  colorBrandForeground2Pressed: "DARK_1",
  colorBrandForegroundLink: "PRIMARY",
  colorBrandForegroundLinkHover: "LIGHT_1",
  colorBrandForegroundLinkPressed: "DARK_1",
  colorBrandForegroundLinkSelected: "LIGHT_2",
  colorBrandForegroundOnLight: "PRIMARY",
  colorBrandForegroundOnLightHover: "LIGHT_1",
  colorBrandForegroundOnLightPressed: "DARK_1",
  colorBrandForegroundOnLightSelected: "LIGHT_2",
  colorBrandStroke1: "PRIMARY",
  colorBrandStroke2: "LIGHT_2",
  colorBrandStroke2Hover: "LIGHT_1",
  colorBrandStroke2Contrast: "DARK_1",
  colorNeutralForeground2BrandHover: "PRIMARY",
  colorNeutralForeground2BrandPressed: "DARK_1",
  colorNeutralForeground2BrandSelected: "PRIMARY",
  colorNeutralForeground3BrandHover: "PRIMARY",
  colorNeutralForeground3BrandPressed: "DARK_1",
  colorNeutralForeground3BrandSelected: "PRIMARY",
  colorNeutralForegroundOnBrand: "__ON_BRAND__",
  colorBrandForegroundInverted: "__ON_BRAND__",
  colorBrandForegroundInvertedHover: "__ON_BRAND__",
  colorBrandForegroundInvertedPressed: "__ON_BRAND__",
  colorBrandBackgroundInverted: "__ON_BRAND_BG__",
  colorBrandBackgroundInvertedHover: "__ON_BRAND_BG__",
  colorBrandBackgroundInvertedPressed: "__ON_BRAND_BG__",
  colorBrandBackgroundInvertedSelected: "__ON_BRAND_BG__",
  colorNeutralStrokeOnBrand: "__ON_BRAND__",
  colorNeutralStrokeOnBrand2: "__ON_BRAND__",
  colorNeutralStrokeOnBrand2Hover: "__ON_BRAND__",
  colorNeutralStrokeOnBrand2Pressed: "__ON_BRAND__",
  colorNeutralStrokeOnBrand2Selected: "__ON_BRAND__"
};
function cy(o = "light", t) {
  const e = o === "dark" ? ey : Jx, i = Ln(t || Xo.accent)[o], r = { ...e };
  return r.fontFamilyBase = '"Segoe UI", "Microsoft YaHei", "PingFang SC", system-ui, sans-serif', r.fontFamilyNumeric = r.fontFamilyBase, r.borderRadiusSmall = "4px", r.borderRadiusMedium = "5px", r.borderRadiusLarge = "6px", Object.entries(dy).forEach(([s, n]) => {
    s in r && (n === "__ON_BRAND__" ? r[s] = o === "dark" ? "#0b0b0b" : "#ffffff" : n === "__ON_BRAND_BG__" ? r[s] = o === "dark" ? "#ffffff" : "#0b0b0b" : r[s] = i[n] || r[s]);
  }), r;
}
function hy(o = "light", t) {
  J0(cy(o, t), document);
}
let mi = null;
function uy() {
  if (mi) return mi;
  const o = () => hy(Xo.theme, Xo.accent);
  return document.addEventListener("mfd-themechange", o), o(), mi = () => {
    document.removeEventListener("mfd-themechange", o), mi = null;
  }, mi;
}
const py = "mfd-", x = (
  /* css */
  `
  :host {
    box-sizing: border-box;
    display: inline-block;
    font-family: var(--mfd-font);
    font-size: var(--mfd-font-size);
    line-height: var(--mfd-line-height);
    color: var(--mfd-text);
    -webkit-font-smoothing: antialiased;
    vertical-align: middle;
  }
  :host([hidden]) { display: none !important; }
  :host([disabled]) { cursor: not-allowed; }
  *, *::before, *::after { box-sizing: border-box; }
  button, input, textarea, select { font: inherit; color: inherit; }
  button { border: 0; margin: 0; padding: 0; background: none; cursor: pointer; }
  :focus-visible { outline: 2px solid var(--mfd-accent); outline-offset: 2px; }
  ::selection { background: var(--mfd-accent); color: #fff; }
`
);
class v extends HTMLElement {
  constructor() {
    super();
    Xe(this, "_onThemeChange", () => {
      this._rendered && this.update?.();
    });
    this.attachShadow({ mode: "open" }), this._connected = !1, this._rendered = !1, this._uid = `mfd-${Math.random().toString(36).slice(2, 9)}`;
  }
  static get observedAttributes() {
    return [];
  }
  connectedCallback() {
    this._connected = !0, this._rendered || (this.render(), this._rendered = !0), document.addEventListener("mfd-themechange", this._onThemeChange);
  }
  disconnectedCallback() {
    this._connected = !1, document.removeEventListener("mfd-themechange", this._onThemeChange), this.unbind?.();
  }
  attributeChangedCallback(e, i, r) {
    i !== r && (this.sync?.(e, r, i), this._rendered && this.update?.());
  }
  /** 子类覆盖，返回 shadow DOM 的 HTML 字符串 */
  html() {
    return `<style>${x}</style><slot></slot>`;
  }
  render() {
    this.shadowRoot.innerHTML = this.html(), this.bind?.();
  }
  update() {
    if (!this._connected) return;
    const e = this.shadowRoot.activeElement, i = e?.dataset?.focusId, r = e?.selectionStart;
    if (this.shadowRoot.innerHTML = this.html(), this.bind?.(), i) {
      const s = this.shadowRoot.querySelector(`[data-focus-id="${i}"]`);
      if (s && (s.focus(), r != null && s.setSelectionRange))
        try {
          s.setSelectionRange(r, r);
        } catch {
        }
    }
  }
  $(e, i = this.shadowRoot) {
    return i ? i.querySelector(e) : null;
  }
  $$(e, i = this.shadowRoot) {
    return i ? Array.from(i.querySelectorAll(e)) : [];
  }
  emit(e, i = {}, r = {}) {
    this.dispatchEvent(new CustomEvent(e, {
      detail: i,
      bubbles: r.bubbles !== !1,
      composed: r.composed !== !1,
      cancelable: !!r.cancelable
    }));
  }
  has(e) {
    return this.hasAttribute(e) && this.getAttribute(e) !== "false";
  }
  getBool(e, i = !1) {
    if (!this.hasAttribute(e)) return i;
    const r = this.getAttribute(e);
    return r === "" || r === "true";
  }
  getNum(e, i = 0) {
    const r = parseFloat(this.getAttribute(e));
    return Number.isFinite(r) ? r : i;
  }
  /** 把属性同步为 DOM 属性，便于 Vue 传入对象/数组 */
  reflectProperty(e) {
    this[e] !== void 0 && this.getAttribute(e) === null && this.setAttribute(e, String(this[e]));
  }
}
function m(o, t) {
  return customElements.get(o) || customElements.define(o, t), t;
}
function q$(o, ...t) {
  return o.reduce((e, i, r) => e + i + (t[r] ?? ""), "");
}
const X$ = (
  /* css */
  `
  .mfd-interactive {
    transition: background-color var(--mfd-duration-fast) var(--mfd-ease-fast),
                border-color var(--mfd-duration-fast) var(--mfd-ease-fast),
                color var(--mfd-duration-fast) var(--mfd-ease-fast),
                transform var(--mfd-duration-fast) var(--mfd-ease-fast),
                box-shadow var(--mfd-duration-fast) var(--mfd-ease-fast);
  }
  :host(:not([disabled])) .mfd-interactive:active { transform: translateY(1px); }
`
), k = (o, t = "") => `<path d="${o}" ${t}/>`, rn = {
  chevronDown: k("M6 9l6 6 6-6"),
  chevronUp: k("M6 15l6-6 6 6"),
  chevronLeft: k("M15 6l-6 6 6 6"),
  chevronRight: k("M9 6l6 6-6 6"),
  chevronDownSmall: k("M8 10l4 4 4-4"),
  caretDown: '<path d="M7 10h10l-5 6z" fill="currentColor" stroke="none"/>',
  check: k("M5 13l4 4L19 7"),
  checkCircle: k("M12 3a9 9 0 100 18 9 9 0 000-18zM8 12l3 3 5-6"),
  close: k("M6 6l12 12M18 6L6 18"),
  add: k("M12 5v14M5 12h14"),
  subtract: k("M5 12h14"),
  remove: k("M5 12h14"),
  search: k("M11 4a7 7 0 105.2 11.7L20 19.5M11 4a7 7 0 00-7 7"),
  more: '<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
  moreVertical: '<circle cx="12" cy="5" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.6" fill="currentColor" stroke="none"/>',
  settings: k("M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z") + k("M19.4 15a1.7 1.7 0 00.3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.6v.2h-4V21a1.7 1.7 0 00-1-1.6 1.7 1.7 0 00-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.6-1H3V11h.2a1.7 1.7 0 001.6-1 1.7 1.7 0 00-.3-1.9L4.2 8 7 5.2l.1.1a1.7 1.7 0 001.9.3A1.7 1.7 0 0010 4V3.8h4V4a1.7 1.7 0 001 1.6 1.7 1.7 0 001.9-.3l.1-.1L19.8 8l-.1.1a1.7 1.7 0 00-.3 1.9 1.7 1.7 0 001.6 1H21v4h-.2a1.7 1.7 0 00-1.4 1z"),
  home: k("M4 11l8-7 8 7v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8zM9 21v-7h6v7"),
  apps: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
  chat: k("M4 5h16v11H9l-5 4V5z"),
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0114 0"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0112 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 015 5"/>',
  heart: k("M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11z"),
  star: k("M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"),
  bell: k("M18 16v-5a6 6 0 10-12 0v5l-2 2h16l-2-2zM10 21h4"),
  sun: k("M12 7a5 5 0 100 10 5 5 0 000-10zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"),
  moon: k("M20 15.5A8.5 8.5 0 018.5 4a8.5 8.5 0 1011.5 11.5z"),
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/>',
  refresh: k("M20 11a8 8 0 10-2.3 6.7M20 5v6h-6"),
  arrowRight: k("M5 12h14M13 6l6 6-6 6"),
  arrowLeft: k("M19 12H5M11 18l-6-6 6-6"),
  arrowUp: k("M12 19V5M6 11l6-6 6 6"),
  arrowDown: k("M12 5v14M6 13l6 6 6-6"),
  delete: k("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"),
  edit: k("M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"),
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h3"/>',
  save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v6h8V4M8 20v-7h8v7"/>',
  folder: k("M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"),
  file: k("M6 3h8l5 5v13H6zM14 3v5h5"),
  download: k("M12 3v12M7 11l5 5 5-5M4 20h16"),
  upload: k("M12 17V5M7 10l5-5 5 5M4 20h16"),
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.2"/>',
  warning: k("M12 3l10 18H2zM12 9v5M12 17.5v.2"),
  error: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  success: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2-2.5 4M12 17v.2"/>',
  menu: k("M4 7h16M4 12h16M4 17h16"),
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: k("M9 6h11M9 12h11M9 18h11M4 6h.2M4 12h.2M4 18h.2"),
  filter: k("M4 6h16l-6 7v6l-4 2v-8z"),
  sort: k("M7 4v16M4 17l3 3 3-3M17 20V4M14 7l3-3 3 3"),
  zoom: '<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20M9 11h4M11 9v4"/>',
  fullScreen: k("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"),
  minimize: k("M5 12h14"),
  maximize: '<rect x="5" y="5" width="14" height="14" rx="1"/>',
  restore: '<rect x="7" y="7" width="12" height="12" rx="1"/><path d="M4 17V5a1 1 0 011-1h12"/>',
  closeWindow: k("M6 6l12 12M18 6L6 18"),
  eye: k("M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z") + '<circle cx="12" cy="12" r="2.5"/>',
  eyeOff: k("M4 4l16 16M9.5 6.4A10 10 0 0112 6c6 0 10 6 10 6a17 17 0 01-3 3.5M6.2 8.2C3.5 9.9 2 12 2 12s4 6 10 6a9.6 9.6 0 003.6-.7M10 10a2.8 2.8 0 004 4"),
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
  unlock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 017.5-2"/>',
  link: k("M10 14a4 4 0 006 .5l2-2a4 4 0 00-5.7-5.7l-1.2 1.2M14 10a4 4 0 00-6-.5l-2 2A4 4 0 0011.7 17l1.2-1.2"),
  external: k("M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"),
  code: k("M9 7l-5 5 5 5M15 7l5 5-5 5"),
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>',
  brush: k("M14 4l6 6-8 8H6v-6zM4 20c0-1 1-2 2-2s2 1 2 2H4z"),
  palette: k("M12 3a9 9 0 000 18c1.5 0 2-1 1.2-2-.8-1 0-2 1.3-2H17a4 4 0 004-4c0-5-4-10-9-10z") + '<circle cx="7.5" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="10" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="7.5" r="1" fill="currentColor" stroke="none"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  history: k("M4 11a8 8 0 112.5 6M4 5v6h6M12 8v4l3 2"),
  trash: k("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"),
  tag: k("M4 12l8-8h7v7l-8 8z") + '<circle cx="15.5" cy="8.5" r="1"/>',
  bookmark: k("M6 4h12v17l-6-4-6 4z"),
  thumbUp: k("M7 10v11H4a1 1 0 01-1-1v-9a1 1 0 011-1h3zM7 10l4-7a2 2 0 013 2l-1 5h5a2 2 0 012 2.4l-1.5 7A2 2 0 0117.6 21H7"),
  camera: '<rect x="3" y="7" width="18" height="14" rx="2"/><circle cx="12" cy="14" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  volume: k("M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 010 6M19.5 6a8 8 0 010 12"),
  wifi: k("M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M12 19.5v.2"),
  power: k("M12 3v9M6.5 6.5a8 8 0 1011 0"),
  print: '<path d="M7 8V3h10v5M7 17H5a2 2 0 01-2-2v-5a2 2 0 012-2h14a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M3 4h2l2.5 11h11L21 7H6"/>',
  emoji: '<circle cx="12" cy="12" r="9"/><path d="M8 14a5 5 0 008 0M9 9h.2M15 9h.2"/>',
  text: k("M5 6h14M12 6v14M9 20h6"),
  bold: k("M8 4h5a4 4 0 010 8H8zM8 12h6a4 4 0 010 8H8z"),
  italic: k("M10 4h8M6 20h8M14 4l-4 16"),
  underline: k("M7 4v8a5 5 0 0010 0V4M5 20h14"),
  alignLeft: k("M4 6h16M4 10h10M4 14h16M4 18h10"),
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="M3 17l5-5 4 4 3-3 6 6"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
  replay10: '<path d="M4.5 10a8 8 0 1 1-.3 4"/><path d="M4.5 4.5v5.5H10"/><text x="12" y="16.5" text-anchor="middle" font-size="8" font-weight="600" fill="currentColor" stroke="none">10</text>',
  forward10: '<path d="M19.5 10a8 8 0 1 0 .3 4"/><path d="M19.5 4.5v5.5H14"/><text x="12" y="16.5" text-anchor="middle" font-size="8" font-weight="600" fill="currentColor" stroke="none">10</text>',
  rotateLeft: '<path d="M4.5 10a8 8 0 1 1-.3 4"/><path d="M4.5 4.5v5.5H10"/>',
  rotateRight: '<path d="M19.5 10a8 8 0 1 0 .3 4"/><path d="M19.5 4.5v5.5H14"/>',
  music: k("M9 18V6l11-2v12M9 18a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM20 16a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"),
  previous: '<path d="M7 5v14" stroke-width="2"/><path d="M19 5L9 12l10 7z" fill="currentColor" stroke="none"/>',
  next: '<path d="M17 5v14" stroke-width="2"/><path d="M5 5l10 7-10 7z" fill="currentColor" stroke="none"/>',
  shuffle: k("M4 6h4l9 12h3M17 4l3 2-3 2M4 18h4l3-4M14 10l3-4h3M17 16l3 2-3 2"),
  repeat: k("M17 3l3 3-3 3M20 6H7a3 3 0 00-3 3v1M7 21l-3-3 3-3M4 18h13a3 3 0 003-3v-1"),
  album: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3a9 9 0 019 9" opacity=".4"/>',
  location: k("M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z") + '<circle cx="12" cy="9" r="2.5"/>',
  phone: k("M6 3h4l2 5-2.5 1.5a12 12 0 005 5L16 12l5 2v4a2 2 0 01-2 2A16 16 0 014 6a2 2 0 012-3z"),
  send: k("M3 11l18-8-8 18-2.5-7.5zM10.5 13.5L21 3"),
  logout: k("M10 4H5a2 2 0 00-2 2v12a2 2 0 002 2h5M14 8l4 4-4 4M18 12H8"),
  login: k("M14 4h5a2 2 0 012 2v12a2 2 0 01-2 2h-5M10 8l-4 4 4 4M6 12h10"),
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 015 .8c0 2-2.5 2.2-2.5 4.2M12 17.5v.2"/>',
  feedback: k("M4 5h16v12H9l-5 4zM8 9h8M8 13h5"),
  rocket: k("M14 4c4 0 6 2 6 6 0 5-6 9-9 10l-3-3c1-3 5-9 6-13zM9 15l-4 1 1-4M14.5 9.5h.2"),
  sparkle: k("M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 17l.7 1.3L21 19l-1.3.7L19 21l-.7-1.3L17 19l1.3-.7z"),
  drag: '<circle cx="9" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.3" fill="currentColor" stroke="none"/>',
  // 桌面外壳专用
  windows: '<path d="M4 7.4 11 6v5H4zM12.5 5.8 20.5 4.5V11h-8zM4 12h7v5L4 15.6zM12.5 12h8v6.5L12.5 17z" fill="currentColor" stroke="none"/>',
  battery: '<rect x="3" y="8" width="15" height="8" rx="2" fill="currentColor" stroke="none"/><rect x="19" y="10.5" width="2" height="3" rx="1" fill="currentColor" stroke="none"/>',
  tray: k("M4 15h5l1.5 2h3L15 15h5"),
  translate: '<path d="M4 6h9M8.5 4v2M13 12l4 4M17 16l2 2M14 20l3-3M6 11c0 4 3 7 7 8M10 8c1 4 4 7 8 8"/>',
  bulb: k("M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5.9 1.1 1 1.6h5c.1-.5.4-1.1 1-1.6A6 6 0 0012 3z"),
  gripVertical: '<circle cx="12" cy="5" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.3" fill="currentColor" stroke="none"/>'
};
function _(o, t = 16, e = "") {
  const i = rn[o] || rn.question;
  return `<svg class="mfd-icon ${e}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`;
}
function fy(o = 20) {
  return `<svg class="mfd-win-logo" width="${o}" height="${o}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2.4" y="2.4" width="9" height="9" rx="0.7" fill="#35C2EF"/>
    <rect x="12.6" y="2.4" width="9" height="9" rx="0.7" fill="#0E9FD9"/>
    <rect x="2.4" y="12.6" width="9" height="9" rx="0.7" fill="#0B8FCE"/>
    <rect x="12.6" y="12.6" width="9" height="9" rx="0.7" fill="#0078C4"/>
  </svg>`;
}
const K = (o, t, e) => Math.min(e, Math.max(t, o));
function U$(o = "mfd") {
  return `${o}-${Math.random().toString(36).slice(2, 10)}`;
}
function G$(o, t = 120) {
  let e;
  return (...i) => {
    clearTimeout(e), e = setTimeout(() => o(...i), t);
  };
}
function f(o = "") {
  return String(o).replace(/[&<>"']/g, (t) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[t]);
}
function Pr(o) {
  return o ? typeof o.getBoundingClientRect == "function" ? o.getBoundingClientRect() : o : { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 };
}
function gy(o) {
  let t = o;
  const e = /* @__PURE__ */ new Set();
  for (; t && !e.has(t); ) {
    if (e.add(t), t.nodeType === 1 && t.tagName?.toLowerCase() === "mfd-window") {
      const s = (t.shadowRoot?.querySelector(".win") || t.shadowRoot?.querySelector(".body") || t).getBoundingClientRect?.();
      if (s && s.width > 8 && s.height > 8) return s;
    }
    const i = t.getRootNode?.();
    i && i.host && i !== t ? t = i.host : t = t.parentElement || (t.parentNode?.nodeType === 9 ? null : t.parentNode);
  }
  return null;
}
function my(o, t, e = {}) {
  const {
    placement: i = "bottom-start",
    gap: r = 6,
    viewportGap: s = 8,
    flip: n = !0
  } = e, a = Pr(o), d = Pr(t);
  let c = e.bounds;
  c && typeof c.getBoundingClientRect == "function" && (c = c.getBoundingClientRect()), c || (c = { left: s, top: s, right: window.innerWidth - s, bottom: window.innerHeight - s });
  let [l, h = "center"] = i.split("-");
  const y = (N) => N === "top" ? a.top - c.top >= d.height + r : N === "bottom" ? c.bottom - a.bottom >= d.height + r : N === "left" ? a.left - c.left >= d.width + r : N === "right" ? c.right - a.right >= d.width + r : !0;
  if (n && !y(l)) {
    const N = { top: "bottom", bottom: "top", left: "right", right: "left" }[l];
    y(N) && (l = N);
  }
  let g = 0, w = 0;
  return l === "top" || l === "bottom" ? (g = l === "top" ? a.top - d.height - r : a.bottom + r, h === "start" ? w = a.left : h === "end" ? w = a.right - d.width : w = a.left + (a.width - d.width) / 2) : (w = l === "left" ? a.left - d.width - r : a.right + r, h === "start" ? g = a.top : h === "end" ? g = a.bottom - d.height : g = a.top + (a.height - d.height) / 2), w = K(w, c.left, Math.max(c.left, c.right - d.width)), g = K(g, c.top, Math.max(c.top, c.bottom - d.height)), { top: g, left: w, placement: `${l}-${h}` };
}
function We(o, t, e = {}) {
  const i = { ...e };
  "bounds" in i || (i.bounds = gy(o));
  const r = my(o, t, i);
  return t.style.top = `${r.top}px`, t.style.left = `${r.left}px`, t.dataset.placement = r.placement, r;
}
function ls(o) {
  const t = () => o();
  return window.addEventListener("scroll", t, !0), window.addEventListener("resize", t), () => {
    window.removeEventListener("scroll", t, !0), window.removeEventListener("resize", t);
  };
}
function ds(o, t, e, i = {}) {
  if (!e) return;
  const r = i.size || 12, s = r / 2, n = i.edge || 10, a = (t.dataset.placement || "bottom-start").split("-")[0], d = Pr(o), c = Pr(t);
  if (e.dataset.side = a, e.style.top = "", e.style.bottom = "", e.style.left = "", e.style.right = "", a === "top" || a === "bottom") {
    const l = d.left + d.width / 2;
    e.style.left = `${K(l - c.left - s, n, Math.max(n, c.width - r - n))}px`, a === "top" ? e.style.bottom = `${-s}px` : e.style.top = `${-s}px`;
  } else {
    const l = d.top + d.height / 2;
    e.style.top = `${K(l - c.top - s, n, Math.max(n, c.height - r - n))}px`, a === "left" ? e.style.right = `${-s}px` : e.style.left = `${-s}px`;
  }
}
function qe(o, t, e = {}) {
  const i = e.ignore || [], r = e.event || "pointerdown", s = (n) => {
    const a = n.composedPath?.() || [];
    a.includes(o) || i.some((d) => a.includes(d) || d?.contains?.(n.target)) || t(n);
  };
  return document.addEventListener(r, s, !0), () => document.removeEventListener(r, s, !0);
}
function Y$(o) {
  if (!o) return !1;
  const t = o.tagName?.toLowerCase();
  return t === "input" || t === "textarea" || o.isContentEditable;
}
function K$(o, t) {
  const e = Number(o);
  return Number.isFinite(e) ? t == null ? String(e) : e.toFixed(t) : "0";
}
function Z$(o, t = 1) {
  const e = String(o).replace("#", ""), i = e.length === 3 ? e.split("").map((a) => a + a).join("") : e, r = parseInt(i.slice(0, 2), 16) || 0, s = parseInt(i.slice(2, 4), 16) || 0, n = parseInt(i.slice(4, 6), 16) || 0;
  return `rgba(${r}, ${s}, ${n}, ${t})`;
}
function J$(o) {
  return o ? (o.trim().startsWith("<"), o) : "";
}
function Ai(o, t, e) {
  o = (o % 360 + 360) % 360;
  const i = e * t, r = i * (1 - Math.abs(o / 60 % 2 - 1)), s = e - i;
  let n = 0, a = 0, d = 0;
  return o < 60 ? [n, a, d] = [i, r, 0] : o < 120 ? [n, a, d] = [r, i, 0] : o < 180 ? [n, a, d] = [0, i, r] : o < 240 ? [n, a, d] = [0, r, i] : o < 300 ? [n, a, d] = [r, 0, i] : [n, a, d] = [i, 0, r], { r: Math.round((n + s) * 255), g: Math.round((a + s) * 255), b: Math.round((d + s) * 255) };
}
function by(o, t, e) {
  o /= 255, t /= 255, e /= 255;
  const i = Math.max(o, t, e), r = Math.min(o, t, e), s = i - r;
  let n = 0;
  return s && (i === o ? n = (t - e) / s % 6 : i === t ? n = (e - o) / s + 2 : n = (o - t) / s + 4, n *= 60, n < 0 && (n += 360)), { h: n, s: i ? s / i : 0, v: i };
}
function vy(o, t, e) {
  const i = (1 - Math.abs(2 * e - 1)) * t, r = i * (1 - Math.abs(o / 60 % 2 - 1)), s = e - i / 2;
  let n = 0, a = 0, d = 0;
  return o < 60 ? [n, a, d] = [i, r, 0] : o < 120 ? [n, a, d] = [r, i, 0] : o < 180 ? [n, a, d] = [0, i, r] : o < 240 ? [n, a, d] = [0, r, i] : o < 300 ? [n, a, d] = [r, 0, i] : [n, a, d] = [i, 0, r], { r: (n + s) * 255, g: (a + s) * 255, b: (d + s) * 255 };
}
function Po(o) {
  const t = String(o || "").trim();
  let e = 0, i = 0, r = 0, s = 1, n;
  if (n = t.match(/^#([0-9a-f]{3,8})$/i)) {
    let a = n[1];
    (a.length === 3 || a.length === 4) && (a = a.split("").map((d) => d + d).join("")), e = parseInt(a.slice(0, 2), 16) || 0, i = parseInt(a.slice(2, 4), 16) || 0, r = parseInt(a.slice(4, 6), 16) || 0, a.length >= 8 && (s = (parseInt(a.slice(6, 8), 16) || 0) / 255);
  } else if (n = t.match(/^rgba?\(([^)]+)\)$/i)) {
    const a = n[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    e = a[0] || 0, i = a[1] || 0, r = a[2] || 0, a[3] != null && (s = uo(a[3], 1));
  } else if (n = t.match(/^hsla?\(([^)]+)\)$/i)) {
    const a = n[1].split(/[\s,/]+/).filter(Boolean), d = vy(Number(a[0]) || 0, uo(a[1], 1), uo(a[2], 1));
    e = d.r, i = d.g, r = d.b, a[3] != null && (s = uo(a[3], 1));
  } else if (n = t.match(/^hsva?\(([^)]+)\)$/i)) {
    const a = n[1].split(/[\s,/]+/).filter(Boolean), d = Ai(Number(a[0]) || 0, uo(a[1], 1), uo(a[2], 1));
    e = d.r, i = d.g, r = d.b, a[3] != null && (s = uo(a[3], 1));
  } else
    return { h: 180, s: 1, v: 1, a: 1 };
  return { ...by(e, i, r), a: K(s, 0, 1) };
}
function uo(o, t = 100) {
  const e = parseFloat(o);
  return Number.isFinite(e) ? String(o).includes("%") ? e / 100 : e / t : 1;
}
function ue({ h: o, s: t, v: e, a: i = 1 }, r = "hex") {
  const { r: s, g: n, b: a } = Ai(o, t, e), d = (c) => Math.round(c).toString(16).padStart(2, "0");
  if (r === "rgb") return i < 1 ? `rgba(${s}, ${n}, ${a}, ${+i.toFixed(2)})` : `rgb(${s}, ${n}, ${a})`;
  if (r === "hsl") {
    const c = Math.max(s, n, a) / 255, l = Math.min(s, n, a) / 255, h = c - l;
    let y = (c + l) / 2, g = h === 0 ? 0 : h / (1 - Math.abs(2 * y - 1));
    const w = Math.round(o), N = (V) => `${Math.round(V * 100)}%`;
    return i < 1 ? `hsla(${w}, ${N(g)}, ${N(y)}, ${+i.toFixed(2)})` : `hsl(${w}, ${N(g)}, ${N(y)})`;
  }
  if (r === "hsv") {
    const c = (l) => `${Math.round(l * 100)}%`;
    return i < 1 ? `hsva(${Math.round(o)}, ${c(t)}, ${c(e)}, ${+i.toFixed(2)})` : `hsv(${Math.round(o)}, ${c(t)}, ${c(e)})`;
  }
  return `#${d(s)}${d(n)}${d(a)}`;
}
const Ts = "repeating-conic-gradient(#c8c8c8 0% 25%, #fff 0% 50%) 50% / 12px 12px", xy = {
  primary: "primary",
  outline: "default",
  subtle: "transparent",
  transparent: "transparent",
  "filled-lighter": "default",
  "filled-darker": "default",
  accent: "primary"
};
function Ls(o, t) {
  if (t) return t;
  const e = o.getAttribute("appearance");
  return e && xy[e] || "default";
}
function yy(o) {
  return o.has("pill") || o.getAttribute("shape") === "circular";
}
const $y = ["appearance", "shape"], Ia = "mfd-autobar-style";
function ky(o) {
  if (!o || o.querySelector?.("#" + Ia)) return;
  const t = document.createElement("style");
  t.id = Ia, t.textContent = wy, o.nodeType === 9 ? o.head.appendChild(t) : o.insertBefore(t, o.firstChild);
}
const wy = (
  /* css */
  `
  .mfd-ab-scroll { scrollbar-width: none !important; -ms-overflow-style: none !important; }
  .mfd-ab-scroll::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
  /* 滚动条占位（opts.gutter 开启）：内容溢出时预留空间，避免 width:100% 子元素被自绘滚动条压住 */
  .mfd-ab-gutter.mfd-ab-has-v { padding-right: var(--mfd-ab-gutter, 10px); }
  .mfd-ab-gutter.mfd-ab-has-h { padding-bottom: var(--mfd-ab-gutter-h, 10px); }
  .mfd-ab { position: absolute; z-index: 6; border-radius: 4px; opacity: 0;
           transition: opacity 120ms ease-out; background: transparent; pointer-events: auto; }
  .mfd-ab.show { opacity: 1; transition: opacity 340ms ease-out; }
  .mfd-ab.dragging { opacity: 1; transition: opacity 340ms ease-out; }
  .mfd-ab.vertical { top: 2px; right: 2px; bottom: 2px; width: 6px; }
  .mfd-ab.horizontal { left: 2px; right: 2px; bottom: 2px; height: 6px; }
  /* fixed 模式：用于 overflow 浮层（如 fixed 下拉），bar 相对视口定位 */
  .mfd-ab.fixed { position: fixed; }
  .mfd-ab-thumb { position: relative; display: block; width: 0; height: 0; cursor: pointer;
                 border-radius: inherit; user-select: none;
                 background-color: var(--mfd-scroll-thumb, rgba(144,147,153,.3));
                 transition: background-color .3s; }
  .mfd-ab-thumb:hover, .mfd-ab.dragging .mfd-ab-thumb {
    background-color: var(--mfd-scroll-thumb-hover, rgba(144,147,153,.5));
  }
  .mfd-ab.vertical > .mfd-ab-thumb { width: 100%; }
  .mfd-ab.horizontal > .mfd-ab-thumb { height: 100%; }
`
), Sy = {
  vertical: { offset: "offsetHeight", scroll: "scrollTop", scrollSize: "scrollHeight", client: "clientHeight", size: "height", axis: "Y", clientPos: "clientY", dir: "top" },
  horizontal: { offset: "offsetWidth", scroll: "scrollLeft", scrollSize: "scrollWidth", client: "clientWidth", size: "width", axis: "X", clientPos: "clientX", dir: "left" }
};
function Jt(o, t, e = {}) {
  if (!o || !t) return { detach() {
  }, update() {
  }, remount() {
  } };
  const i = o.getRootNode();
  ky(i), o.classList.add("mfd-ab-scroll");
  const r = !!e.fixed;
  !r && getComputedStyle(t).position === "static" && (t.style.position = "relative");
  const s = r ? i : t, n = [];
  e.vertical !== !1 && n.push("vertical"), e.horizontal !== !1 && n.push("horizontal");
  const a = {}, d = (W) => {
    const tt = document.createElement("div");
    tt.className = `mfd-ab ${W}${r ? " fixed" : ""}`;
    const at = document.createElement("div");
    return at.className = "mfd-ab-thumb", tt.appendChild(at), s.appendChild(tt), { bar: tt, thumb: at, map: Sy[W] };
  };
  for (const W of n) a[W] = d(W);
  const c = !!e.gutter;
  c && o.classList.add("mfd-ab-gutter");
  const l = (W) => e.persist === !0 || !!e.persist && typeof e.persist == "object" && !!e.persist[W], h = () => {
    c && n.includes("vertical") && o.classList.toggle("mfd-ab-has-v", o.scrollHeight > o.clientHeight + 1), c && n.includes("horizontal") && o.classList.toggle("mfd-ab-has-h", o.scrollWidth > o.clientWidth + 1);
    for (const W of n) {
      const { bar: tt, thumb: at, map: O } = a[W];
      if (l(W) && tt.classList.toggle("show", o[O.scrollSize] > o[O.client] + 1), r) {
        const X = o.getBoundingClientRect();
        W === "vertical" ? (tt.style.top = `${X.top + 2}px`, tt.style.right = `${Math.max(0, window.innerWidth - X.right - 2)}px`, tt.style.bottom = `${Math.max(0, window.innerHeight - X.bottom - 2)}px`) : (tt.style.left = `${X.left + 2}px`, tt.style.right = `${Math.max(0, window.innerWidth - X.right - 2)}px`, tt.style.bottom = `${Math.max(0, window.innerHeight - X.bottom - 2)}px`);
      }
      const Dt = o[O.client] * 100 / (o[O.scrollSize] || 1);
      at.style[O.size] = Dt < 100 ? `${Dt}%` : "";
      const kt = o[O.scroll] * 100 / (o[O.client] || 1);
      at.style.transform = `translate${O.axis}(${kt}%)`;
    }
  }, y = () => h();
  o.addEventListener("scroll", y, { passive: !0 });
  const g = () => {
    for (const W of n) l(W) || a[W].bar.classList.add("show");
  }, w = () => {
    if (!V)
      for (const W of n) l(W) || a[W].bar.classList.remove("show");
  }, N = r ? o : t;
  N.addEventListener("mouseenter", g), N.addEventListener("mouseleave", w);
  let V = null;
  const Rt = () => {
    V && (V.bar.classList.remove("dragging"), document.removeEventListener("mousemove", we), document.removeEventListener("mouseup", No), document.onselectstart = null, V = null);
  }, we = (W) => {
    if (!V) return;
    const { bar: tt, thumb: at, map: O } = V, Dt = V.grab, kt = (tt.getBoundingClientRect()[O.dir] - W[O.clientPos]) * -1, X = at[O.offset] - Dt, ai = (kt - X) * 100 / (tt[O.offset] || 1);
    o[O.scroll] = ai * o[O.scrollSize] / 100;
  }, No = () => Rt(), ni = [];
  for (const W of n) {
    const { bar: tt, thumb: at, map: O } = a[W], Dt = (X) => {
      X.ctrlKey || X.button === 2 || (X.stopImmediatePropagation(), X.preventDefault(), V = { bar: tt, thumb: at, map: O }, V.grab = at[O.offset] - (X[O.clientPos] - at.getBoundingClientRect()[O.dir]), tt.classList.add("dragging"), document.addEventListener("mousemove", we), document.addEventListener("mouseup", No), document.onselectstart = () => !1);
    }, kt = (X) => {
      if (X.target === at) return;
      const ai = Math.abs(X.target.getBoundingClientRect()[O.dir] - X[O.clientPos]), us = at[O.offset] / 2, ps = (ai - us) * 100 / (tt[O.offset] || 1);
      o[O.scroll] = ps * o[O.scrollSize] / 100;
    };
    at.addEventListener("mousedown", Dt), tt.addEventListener("mousedown", kt), ni.push([at, "mousedown", Dt], [tt, "mousedown", kt]);
  }
  let lo;
  typeof ResizeObserver < "u" && (lo = new ResizeObserver(() => h()), lo.observe(o), o.firstElementChild && lo.observe(o.firstElementChild));
  const or = () => h();
  return window.addEventListener("resize", or), requestAnimationFrame(h), {
    update: h,
    /** 当 scroller/容器被 innerHTML 重建后，重建 bar DOM 并重新绑定交互 */
    remount() {
      for (const W of n) {
        const tt = a[W], at = d(W);
        tt.bar.remove(), a[W] = at;
        const { bar: O, thumb: Dt, map: kt } = at;
        Dt.addEventListener("mousedown", (X) => {
          X.ctrlKey || X.button === 2 || (X.stopImmediatePropagation(), X.preventDefault(), V = { bar: O, thumb: Dt, map: kt }, V.grab = Dt[kt.offset] - (X[kt.clientPos] - Dt.getBoundingClientRect()[kt.dir]), O.classList.add("dragging"), document.addEventListener("mousemove", we), document.addEventListener("mouseup", No), document.onselectstart = () => !1);
        }), O.addEventListener("mousedown", (X) => {
          if (X.target === Dt) return;
          const ai = Math.abs(X.target.getBoundingClientRect()[kt.dir] - X[kt.clientPos]), us = Dt[kt.offset] / 2, ps = (ai - us) * 100 / (O[kt.offset] || 1);
          o[kt.scroll] = ps * o[kt.scrollSize] / 100;
        });
      }
      h();
    },
    detach() {
      Rt(), o.removeEventListener("scroll", y), N.removeEventListener("mouseenter", g), N.removeEventListener("mouseleave", w), ni.forEach(([W, tt, at]) => W.removeEventListener(tt, at)), lo?.disconnect(), window.removeEventListener("resize", or), Object.values(a).forEach(({ bar: W }) => W.remove()), o.classList.remove("mfd-ab-scroll", "mfd-ab-gutter", "mfd-ab-has-v", "mfd-ab-has-h");
    }
  };
}
const Tr = (o, t = 16) => o ? o.trim().startsWith("<") ? o : _(o, t) : "", _y = (
  /* css */
  `
  :host { display: inline-flex; vertical-align: middle; }
  .btn {
    position: relative; display: inline-flex; align-items: center; justify-content: center;
    gap: var(--mfd-btn-gap, 8px); height: var(--mfd-btn-height, 32px);
    min-width: var(--mfd-btn-min-width, 0);
    padding: var(--mfd-btn-padding, 5px 12px 6px);
    background: var(--mfd-surface); color: var(--mfd-text);
    border: 1px solid var(--mfd-border); border-bottom-color: var(--mfd-border-strong);
    border-radius: var(--mfd-btn-radius, var(--mfd-radius));
    font-size: var(--mfd-btn-font-size, 14px); font-weight: var(--mfd-btn-font-weight, 400);
    white-space: nowrap; user-select: none; overflow: hidden;
    transition: background-color 120ms var(--mfd-ease-fast), border-color 120ms var(--mfd-ease-fast),
                color 120ms var(--mfd-ease-fast), transform 150ms ease-out, box-shadow 150ms ease-out;
  }
  /* disabled 写在宿主上，:not([disabled]) 必须放在 :host 上，写 .btn:not([disabled]) 永远成立导致禁用态仍高亮 */
  :host(:not([disabled])) .btn:hover { background: var(--mfd-surface-hover); }
  :host(:not([disabled])) .btn:active {
    background: var(--mfd-surface-active); border-bottom-color: var(--mfd-border);
    transform: translateY(1px);
  }
  .btn:focus-visible { outline: 2px solid var(--mfd-accent); outline-offset: 2px; }
  :host([variant="primary"]) .btn, :host([variant="toggle"][checked]) .btn {
    color: #fff; background: var(--mfd-accent);
    border-color: var(--mfd-accent-light-1); border-bottom-color: var(--mfd-accent-dark-1);
  }
  :host([variant="primary"]:not([disabled])) .btn:hover, :host([variant="toggle"][checked]:not([disabled])) .btn:hover {
    background: var(--mfd-accent-light-1); border-color: var(--mfd-accent-light-2);
  }
  :host([variant="primary"]:not([disabled])) .btn:active, :host([variant="toggle"][checked]:not([disabled])) .btn:active {
    background: var(--mfd-accent-light-3); border-color: var(--mfd-accent-light-3);
    color: rgba(255,255,255,.63);
  }
  :host([variant="transparent"]) .btn { background: transparent; border-color: transparent; }
  :host([variant="transparent"]:not([disabled])) .btn:hover { background: var(--mfd-hover-color); }
  :host([variant="transparent"]:not([disabled])) .btn:active { background: var(--mfd-press-color); }
  :host([variant="link"]) .btn {
    height: auto; padding: 6px 12px; background: transparent; border: 0;
    color: var(--mfd-accent); border-radius: var(--mfd-radius-md);
  }
  :host([variant="link"]:not([disabled])) .btn:hover { background: var(--mfd-hover-color); }
  :host([variant="pill"]) .btn { border-radius: var(--mfd-radius-pill); padding-inline: 16px; }
  :host([icon-only]) .btn { width: 32px; padding: 0; gap: 0; }
  :host([icon-only]) .btn slot { display: none; }
  /* 尺寸档位通过 CSS 变量下发，元素级 style 可直接覆盖 --mfd-btn-* 实现任意放大 */
  :host([size="small"]) { --mfd-btn-height: 26px; --mfd-btn-font-size: 12px; --mfd-btn-padding: 3px 10px 4px; --mfd-btn-gap: 6px; }
  :host([size="large"]) { --mfd-btn-height: 38px; --mfd-btn-font-size: 15px; --mfd-btn-padding: 7px 16px 8px; --mfd-btn-gap: 10px; }
  :host([disabled]) .btn {
    color: var(--mfd-text-disabled); background: var(--mfd-surface-active);
    border-color: var(--mfd-border-subtle); cursor: not-allowed; transform: none;
  }
  :host([variant="primary"][disabled]) .btn {
    color: rgba(255,255,255,.9); background: #cdcdcd; border-color: #cdcdcd;
  }
  .btn .ico { display: inline-flex; flex: none; }
  .btn .ico svg { display: block; }
  .btn .chev { margin-left: auto; opacity: .7; }
  .btn slot { display: inline; }
  .spinner {
    width: 14px; height: 14px; border-radius: 50%;
    border: 2px solid currentColor; border-right-color: transparent;
    animation: mfd-spin .7s linear infinite;
  }
  @keyframes mfd-spin { to { transform: rotate(360deg); } }
`
);
class Ie extends v {
  static get observedAttributes() {
    return [
      "variant",
      "checked",
      "disabled",
      "loading",
      "icon",
      "icon-right",
      "size",
      "icon-only",
      "type",
      "href",
      "title",
      ...$y
    ];
  }
  constructor() {
    super(), this.type = this.getAttribute("type") || "button";
  }
  connectedCallback() {
    !this.hasAttribute("variant") && this.getAttribute("appearance") && this.setAttribute("variant", Ls(this, null)), super.connectedCallback();
  }
  sync(t) {
    t === "appearance" && !this.hasAttribute("variant") && this.getAttribute("appearance") && this.setAttribute("variant", Ls(this, null));
  }
  html() {
    const t = Ls(this, this.getAttribute("variant")), e = yy(this) && !this.hasAttribute("variant"), i = Tr(this.getAttribute("icon"), 16), r = Tr(this.getAttribute("icon-right"), 16), s = this.has("loading"), n = t === "dropdown" ? _("chevronDownSmall", 14) : "";
    return `<style>${x}${_y}${e ? ":host .btn{border-radius:var(--mfd-radius-pill);padding-inline:16px}" : ""}</style>
      <button class="btn" part="button" type="${this.getAttribute("type") || "button"}"
        aria-pressed="${this.has("checked") && t === "toggle"}"
        title="${f(this.getAttribute("title") || "")}">
        ${s ? '<span class="spinner"></span>' : i ? `<span class="ico">${i}</span>` : ""}
        <slot></slot>${r ? `<span class="ico">${r}</span>` : ""}${n ? `<span class="chev">${n}</span>` : ""}
      </button>`;
  }
  // 监听器放在 bind()：主题切换等触发 update() 重建 innerHTML 后会重新绑定
  bind() {
    const t = this.$(".btn");
    t && (this.has("disabled") || this.has("loading") ? t.setAttribute("disabled", "") : t.removeAttribute("disabled"), t.addEventListener("click", (e) => {
      if (this.has("disabled") || this.has("loading")) {
        e.preventDefault(), e.stopPropagation();
        return;
      }
      this.getAttribute("variant") === "toggle" && (this.toggleAttribute("checked", !this.has("checked")), this.emit("change", { checked: this.has("checked") })), this.emit("mfd-click", { originalEvent: e }), this.getAttribute("type") === "submit" && this.closest("form")?.requestSubmit?.();
    }));
  }
}
m("mfd-button", Ie);
class Fn extends Ie {
  static get observedAttributes() {
    return [...Ie.observedAttributes, "icon-only"];
  }
  html() {
    return super.html().replace("</style>", `
      :host { width: 32px; }
      .btn { width: 32px; padding: 0; gap: 0; background: transparent; border-color: transparent; }
      .btn slot { display: none; }
      .btn .ico { margin: 0; }
      :host(:not([disabled])) .btn:hover { background: var(--mfd-hover-color); }
      :host(:not([disabled])) .btn:active { background: var(--mfd-press-color); }
      :host([variant="primary"]) .btn { background: var(--mfd-accent); border-color: var(--mfd-accent); }
      </style>`);
  }
}
m("mfd-icon-button", Fn);
const Ay = (
  /* css */
  `
  :host { display: inline-flex; align-items: center; justify-content: center; flex: none; line-height: 0; color: inherit; }
  :host svg { width: var(--mfd-icon-size, 20px); height: var(--mfd-icon-size, 20px); }
`
);
class Cy extends v {
  static get observedAttributes() {
    return ["icon", "size"];
  }
  html() {
    const t = this.getAttribute("icon") || "", e = this.getNum("size", 20);
    return `<style>${x}${Ay}</style><span style="--mfd-icon-size:${e}px">${t ? _(t, e) : ""}</span>`;
  }
}
m("mfd-icon", Cy);
const Xd = (
  /* css */
  `
  :host { display: inline-flex; width: 100%; max-width: 100%; }
  .wrap {
    position: relative; display: flex; align-items: center; gap: 6px; width: 100%;
    height: 32px; padding: 0 10px; background: var(--mfd-surface);
    border: 1px solid var(--mfd-border); border-bottom-color: var(--mfd-border-strong);
    border-radius: var(--mfd-radius); color: var(--mfd-text);
    transition: border-color 120ms var(--mfd-ease-fast), background-color 120ms var(--mfd-ease-fast);
  }
  .wrap:hover:not(.disabled) { background: var(--mfd-surface-hover); }
  .wrap.focus {
    border: 1px solid var(--mfd-accent);
    border-bottom-color: var(--mfd-accent);
    background: var(--mfd-surface-strong);
  }
  .wrap.disabled { color: var(--mfd-text-disabled); background: var(--mfd-surface-active); cursor: not-allowed; }
  input, textarea {
    flex: 1; min-width: 0; width: 100%; height: 100%; border: 0; outline: 0;
    background: transparent; color: inherit; font-size: 14px; padding: 0; resize: none;
  }
  input:focus-visible, textarea:focus-visible { outline: none; }
  input::placeholder, textarea::placeholder { color: var(--mfd-text-tertiary); }
  .affix { display: inline-flex; align-items: center; flex: none; color: var(--mfd-text-secondary); }
  .action {
    display: inline-flex; align-items: center; justify-content: center; flex: none;
    width: 20px; height: 20px; border-radius: var(--mfd-radius-xs); color: var(--mfd-text-secondary);
    opacity: .7; transition: opacity 120ms, background 120ms;
  }
  .action[data-clear] { opacity: .35; }
  .wrap.has-value .action[data-clear], .action:hover { opacity: 1; }
  .action:hover { background: var(--mfd-hover-color); }
  :host([size="small"]) .wrap { height: 26px; font-size: 12px; }
  :host([size="compact"]) .wrap { height: 24px; font-size: 12px; padding: 0 8px; border-radius: var(--mfd-radius-sm); }
  :host([size="large"]) .wrap { height: 38px; }
  :host([no-border]) .wrap { border-color: transparent; background: var(--mfd-hover-color); }
`
);
class Qe extends v {
  static get observedAttributes() {
    return [
      "value",
      "placeholder",
      "type",
      "disabled",
      "readonly",
      "clearable",
      "prefix-icon",
      "suffix-icon",
      "password",
      "size",
      "maxlength",
      "name",
      "autofocus",
      "no-border",
      "label"
    ];
  }
  get value() {
    return this.getAttribute("value") ?? "";
  }
  set value(t) {
    const e = String(t ?? "");
    this.getAttribute("value") !== e && this.setAttribute("value", e);
    const i = this.$("input");
    i && i.value !== e && (i.value = e);
  }
  html() {
    const t = this.has("password") ? "password" : this.getAttribute("type") || "text", e = Tr(this.getAttribute("prefix-icon"), 16), i = Tr(this.getAttribute("suffix-icon"), 16), r = this.getAttribute("label"), s = this.has("clearable");
    return this._clearableRendered = s, `<style>${x}${Xd}</style>
      <label class="wrap ${this.has("disabled") ? "disabled" : ""} ${this.value ? "has-value" : ""}">
        ${e ? `<span class="affix">${e}</span>` : ""}
        ${r ? `<span class="affix">${f(r)}</span>` : ""}
        <input data-focus-id type="${t}" part="input"
          value="${f(this.value)}"
          placeholder="${f(this.getAttribute("placeholder") || "")}"
          ${this.has("disabled") ? "disabled" : ""}
          ${this.has("readonly") ? "readonly" : ""}
          ${this.getAttribute("maxlength") ? `maxlength="${this.getAttribute("maxlength")}"` : ""}
          ${this.getAttribute("name") ? `name="${f(this.getAttribute("name"))}"` : ""}
          autocomplete="off" spellcheck="false" />
        ${i ? `<span class="affix">${i}</span>` : ""}
        ${s ? `<span class="action" data-clear role="button" aria-label="清空">${_("close", 12)}</span>` : ""}
        ${this.has("password") ? `<span class="action" data-reveal role="button" aria-label="显示密码">${_("eye", 15)}</span>` : ""}
      </label>`;
  }
  update() {
    if (!this._connected) return;
    const t = this.$("input");
    if (!t) return this.render();
    const e = this.value;
    if (this.has("clearable") !== this._clearableRendered) return this.render();
    t.value !== e && (t.value = e), this.$(".wrap")?.classList.toggle("has-value", !!e);
  }
  bind() {
    const t = this.$(".wrap"), e = this.$("input");
    e && (e.addEventListener("focus", () => t.classList.add("focus")), e.addEventListener("blur", () => t.classList.remove("focus")), e.addEventListener("input", () => {
      this.value = e.value, this.emit("input", { value: e.value }), this.emit("update:modelValue", { value: e.value });
    }), e.addEventListener("change", () => this.emit("change", { value: e.value })), e.addEventListener("keydown", (i) => {
      i.key === "Enter" && this.emit("search", { value: e.value });
    }), this.$("[data-clear]")?.addEventListener("click", () => {
      this.value = "", e.value = "", e.focus(), this.emit("input", { value: "" }), this.emit("change", { value: "" }), this.emit("update:modelValue", { value: "" });
    }), this.$("[data-reveal]")?.addEventListener("click", (i) => {
      const r = e.type === "password" ? "text" : "password";
      e.type = r, i.currentTarget.innerHTML = _(r === "password" ? "eye" : "eyeOff", 15);
    }), this.has("autofocus") && requestAnimationFrame(() => e.focus()));
  }
  focus() {
    this.$("input")?.focus();
  }
}
m("mfd-input", Qe);
class zy extends Qe {
  static get observedAttributes() {
    return [...Qe.observedAttributes, "rows", "auto-size", "fill"];
  }
  html() {
    const t = this.getAttribute("rows") || "3", e = this.has("fill");
    return `<style>${x}${Xd}
      :host { display: block; }
      .wrap { position: relative; height: auto; min-height: 32px; padding: 6px 10px; align-items: flex-start; }
      textarea { min-height: ${Number(t) * 21 + 12}px; height: auto; resize: vertical; line-height: 21px; }
      .affix, .action { margin-top: 2px; }
      /* fill：撑满父容器高度，textarea 自身滚动（配自绘滚动条） */
      ${e ? `:host { height: 100%; }
      .wrap { height: 100%; box-sizing: border-box; }
      textarea { height: 100%; min-height: 0; resize: none; }` : ""}
    </style>
      <div class="wrap ${this.has("disabled") ? "disabled" : ""} ${this.value ? "has-value" : ""}">
        <textarea data-focus-id part="input" rows="${t}"
          placeholder="${f(this.getAttribute("placeholder") || "")}"
          ${this.has("disabled") ? "disabled" : ""}
          ${this.has("readonly") ? "readonly" : ""}>${f(this.value)}</textarea>
        ${this.has("clearable") ? `<span class="action" data-clear role="button" aria-label="清空">${_("close", 12)}</span>` : ""}
      </div>`;
  }
  update() {
    const t = this.$("textarea");
    if (!t) return this.render();
    t.value !== this.value && (t.value = this.value), this.$(".wrap")?.classList.toggle("has-value", !!this.value);
  }
  bind() {
    const t = this.$(".wrap"), e = this.$("textarea");
    e.addEventListener("focus", () => t.classList.add("focus")), e.addEventListener("blur", () => t.classList.remove("focus")), e.addEventListener("input", () => {
      this.value = e.value, this.emit("input", { value: e.value }), this.emit("update:modelValue", { value: e.value }), this.has("auto-size") && (e.style.height = "auto", e.style.height = `${e.scrollHeight}px`), this._autoScrollbar?.update();
    }), e.addEventListener("change", () => this.emit("change", { value: e.value })), this.$("[data-clear]")?.addEventListener("click", () => {
      this.value = "", e.value = "", this.emit("input", { value: "" }), this.emit("update:modelValue", { value: "" });
    }), this._autoScrollbar?.detach(), this._autoScrollbar = Jt(e, t, { vertical: !0, horizontal: !1 });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
m("mfd-textarea", zy);
class Ud extends Qe {
  static get observedAttributes() {
    return [...Qe.observedAttributes, "placeholder"];
  }
  connectedCallback() {
    this.hasAttribute("clearable") || this.setAttribute("clearable", ""), super.connectedCallback();
  }
  html() {
    return super.html().replace("<style>", `<style>
      :host { display: inline-flex; width: 240px; }
      .wrap { background: var(--mfd-surface-active); border-bottom-color: var(--mfd-border); }
    `).replace('placeholder=""', 'placeholder="搜索"');
  }
  bind() {
    super.bind?.();
    const t = this.$("input");
    t && !t.placeholder && (t.placeholder = "搜索");
  }
}
m("mfd-search-box", Ud);
const By = (
  /* css */
  `
  :host { display: inline-flex; align-items: center; vertical-align: middle; }
  .root { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; user-select: none; }
  .box {
    position: relative; width: 18px; height: 18px; flex: none; border-radius: var(--mfd-radius-sm);
    border: 1px solid var(--mfd-border-strong); background: var(--mfd-surface);
    display: inline-flex; align-items: center; justify-content: center;
    transition: background 120ms var(--mfd-ease-fast), border-color 120ms var(--mfd-ease-fast), transform 150ms ease-out;
  }
  .root:hover .box { background: var(--mfd-surface-hover); }
  .root:active .box { transform: scale(.92); }
  .box svg { opacity: 0; transform: scale(.6); transition: opacity 120ms var(--mfd-ease-fast), transform 167ms var(--mfd-ease-strong); color: #fff; }
  .root.on .box { background: var(--mfd-accent); border-color: var(--mfd-accent); }
  .root.on .box svg, .root.ind .box svg { opacity: 1; transform: scale(1); }
  .root.ind .box { background: var(--mfd-accent); border-color: var(--mfd-accent); }
  .root.disabled { opacity: .45; cursor: not-allowed; }
  .label { font-size: 14px; color: var(--mfd-text); white-space: nowrap; }
`
);
class Gd extends v {
  static get observedAttributes() {
    return ["checked", "indeterminate", "disabled", "value", "name"];
  }
  get checked() {
    return this.has("checked");
  }
  set checked(t) {
    t ? this.setAttribute("checked", "") : this.removeAttribute("checked");
  }
  html() {
    const t = this.has("checked"), e = this.has("indeterminate");
    return `<style>${x}${By}</style>
      <div class="root ${t ? "on" : ""} ${e ? "ind" : ""} ${this.has("disabled") ? "disabled" : ""}"
        role="checkbox" tabindex="0" aria-checked="${e ? "mixed" : t}">
        <span class="box">${_(e ? "subtract" : "check", 13)}</span>
        <span class="label"><slot></slot></span>
      </div>`;
  }
  bind() {
    const t = this.$(".root"), e = () => {
      this.has("disabled") || (this.checked = !this.checked, this.removeAttribute("indeterminate"), this.emit("change", { checked: this.checked, value: this.getAttribute("value") }), this.emit("update:modelValue", { value: this.checked }));
    };
    t.addEventListener("click", e), t.addEventListener("keydown", (i) => {
      (i.key === " " || i.key === "Enter") && (i.preventDefault(), e());
    });
  }
}
m("mfd-checkbox", Gd);
const Ey = (
  /* css */
  `
  :host { display: inline-flex; align-items: center; }
  .root { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; user-select: none; }
  .dot {
    width: 18px; height: 18px; flex: none; border-radius: 50%; border: 2px solid #999;
    background: var(--mfd-surface); display: inline-flex; align-items: center; justify-content: center;
    transition: border-color 120ms, box-shadow 167ms var(--mfd-ease-strong), transform 150ms;
  }
  .root:hover .dot { border-color: var(--mfd-accent); }
  .root:active .dot { transform: scale(.94); }
  .root.on .dot {
    width: 22px; height: 22px; margin: -2px; border: 0;
    box-shadow: inset 0 0 0 5px var(--mfd-surface-strong), inset 0 0 0 12px var(--mfd-accent);
  }
  .root.disabled { opacity: .45; cursor: not-allowed; }
`
);
class Yd extends v {
  static get observedAttributes() {
    return ["checked", "disabled", "name", "value"];
  }
  get checked() {
    return this.has("checked");
  }
  set checked(t) {
    t ? this.setAttribute("checked", "") : this.removeAttribute("checked");
  }
  html() {
    return `<style>${x}${Ey}</style>
      <div class="root ${this.has("checked") ? "on" : ""} ${this.has("disabled") ? "disabled" : ""}"
        role="radio" tabindex="0" aria-checked="${this.has("checked")}">
        <span class="dot"></span><span class="label"><slot></slot></span>
      </div>`;
  }
  bind() {
    this.$(".root").addEventListener("click", () => this.check()), this.$(".root").addEventListener("keydown", (t) => {
      (t.key === " " || t.key === "Enter") && (t.preventDefault(), this.check());
    });
  }
  check() {
    if (this.has("disabled")) return;
    const t = this.getAttribute("name");
    t && document.querySelectorAll(`mfd-radio[name="${CSS.escape(t)}"]`).forEach((e) => {
      e !== this && e.removeAttribute("checked");
    }), this.checked = !0, this.emit("change", { checked: !0, value: this.getAttribute("value") ?? this.textContent });
  }
}
m("mfd-radio", Yd);
const Ny = (
  /* css */
  `
  :host { display: inline-flex; vertical-align: middle; }
  .root { display: inline-flex; align-items: center; gap: 8px; user-select: none; }
  .track {
    box-sizing: border-box;
    display: inline-flex; align-items: center; flex-direction: row;
    outline: none; user-select: none; contain: content;
    padding: 0 var(--spacingHorizontalXXS);
    width: 40px; height: 20px;
    background-color: var(--colorTransparentBackground);
    border: 1px solid var(--colorNeutralStrokeAccessible);
    border-radius: var(--borderRadiusCircular);
  }
  .track:not(.disabled) { cursor: pointer; }
  .track:hover { background: none; border-color: var(--colorNeutralStrokeAccessibleHover); }
  .track:active { border-color: var(--colorNeutralStrokeAccessiblePressed); }
  .track.disabled { border: 1px solid var(--colorNeutralStrokeDisabled); background-color: none; pointer: default; }
  .track.on { background: var(--colorCompoundBrandBackground); border-color: var(--colorCompoundBrandBackground); }
  .track.on:hover { background: var(--colorCompoundBrandBackgroundHover); border-color: var(--colorCompoundBrandBackgroundHover); }
  .track.on:active { background: var(--colorCompoundBrandBackgroundPressed); border-color: var(--colorCompoundBrandBackgroundPressed); }
  .track.on.disabled { background: var(--colorNeutralBackgroundDisabled); border-color: var(--colorNeutralStrokeDisabled); }
  .checked-indicator {
    height: 14px; width: 14px; border-radius: 50%;
    margin-inline-start: 0;
    background-color: var(--colorNeutralForeground3);
    transition-duration: var(--durationNormal);
    transition-timing-function: var(--curveEasyEase);
    transition-property: margin-inline-start;
  }
  .track.on .checked-indicator { background-color: var(--colorNeutralForegroundInverted); margin-inline-start: calc(100% - 14px); }
  .track.on:hover .checked-indicator { background: var(--colorNeutralForegroundInvertedHover); }
  .track.on:active .checked-indicator { background: var(--colorNeutralForegroundInvertedPressed); }
  .track:hover .checked-indicator { background-color: var(--colorNeutralForeground3Hover); }
  .track:active .checked-indicator { background-color: var(--colorNeutralForeground3Pressed); }
  .track.disabled .checked-indicator { background: var(--colorNeutralForegroundDisabled); }
  .track.on.disabled .checked-indicator { background-color: var(--colorNeutralForegroundDisabled); }
  .track:focus-visible { outline: none; }
  .track:focus-visible {
    border-color: var(--colorTransparentStroke);
    outline: var(--strokeWidthThick) solid var(--colorTransparentStroke);
    outline-offset: 1px;
    box-shadow: var(--shadow4), 0 0 0 2px var(--colorStrokeFocus2);
  }
  .text { font-size: var(--mfd-font-size); color: var(--mfd-text); }
  @media (forced-colors: active) {
    .track { border-color: InactiveBorder; }
    .track.on, .track.on:active, .track.on:hover { background: Highlight; border-color: Highlight; }
    .checked-indicator, .track:hover .checked-indicator, .track:active .checked-indicator { background-color: CanvasText; }
    .track.on .checked-indicator, .track.on:hover .checked-indicator, .track.on:active .checked-indicator { background-color: HighlightText; }
    .track.disabled .checked-indicator, .track.on.disabled .checked-indicator { background-color: GrayText; }
  }
`
);
class My extends v {
  static get observedAttributes() {
    return ["checked", "disabled", "checked-text", "unchecked-text", "name"];
  }
  get checked() {
    return this.has("checked");
  }
  set checked(t) {
    t ? this.setAttribute("checked", "") : this.removeAttribute("checked");
  }
  html() {
    const t = this.getAttribute("checked-text"), e = this.getAttribute("unchecked-text"), i = this.has("checked");
    return `<style>${x}${Ny}</style>
      <div class="root ${i ? "on" : ""} ${this.has("disabled") ? "disabled" : ""}">
        <span class="track ${i ? "on" : ""} ${this.has("disabled") ? "disabled" : ""}"
          role="switch" aria-checked="${i}" tabindex="0">
          <span class="checked-indicator" part="checked-indicator"></span>
        </span>
        ${t || e ? `<span class="text">${f(i ? t || "" : e || "")}</span>` : ""}
      </div>`;
  }
  bind() {
    const t = this.$(".track"), e = () => {
      this.has("disabled") || (this.checked = !this.checked, this.emit("change", { checked: this.checked }), this.emit("update:modelValue", { value: this.checked }));
    };
    t.addEventListener("click", e), t.addEventListener("keydown", (i) => {
      (i.key === " " || i.key === "Enter") && (i.preventDefault(), e());
    });
  }
}
m("mfd-switch", My);
const Iy = (
  /* css */
  `
  :host { display: inline-flex; width: 200px; height: 22px; align-items: center; --mfd-slider-pad: 8px; }
  :host([hollow]) { --mfd-slider-pad: 11px; }
  .root { position: relative; width: 100%; height: 22px; touch-action: none; }
  .track {
    position: absolute; left: var(--mfd-slider-pad); right: var(--mfd-slider-pad); top: 9.5px; height: 3px;
    border-radius: 2px; background: var(--mfd-slider-groove);
  }
  .fill { position: absolute; top: 9.5px; height: 3px; border-radius: 2px; background: var(--mfd-accent); }
  .handle {
    position: absolute; top: 3px; width: 16px; height: 16px; margin-left: -8px;
    border-radius: 50%; background: var(--mfd-flyout-bg);
    border: 4px solid var(--mfd-accent); box-shadow: none; cursor: grab;
  }
  .handle:active { cursor: grabbing; background: var(--mfd-accent); }
  .knob {
    display: none; position: absolute; left: 50%; top: 50%; width: 10px; height: 10px; border-radius: 5px;
    background: var(--mfd-accent); transform: translate(-50%, -50%) scale(1);
    transition: transform 100ms var(--mfd-ease-fast), background-color 100ms var(--mfd-ease-fast);
  }
  .root:hover .knob { transform: translate(-50%, -50%) scale(1.15); }
  :host([hollow]) .track, :host([hollow]) .fill { top: 9px; height: 4px; }
  :host([hollow]) .handle {
    top: 0; width: 22px; height: 22px; margin-left: -11px;
    background: var(--mfd-surface-strong);
    border: 1px solid var(--mfd-border-strong);
    box-shadow: 0 1px 3px var(--mfd-shadow-color);
  }
  :host([hollow]) .handle:active { background: var(--mfd-surface-strong); }
  :host([hollow]) .knob { display: block; }
  .tip {
    position: absolute; left: 50%; bottom: 24px; transform: translateX(-50%);
    background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
    border-radius: var(--mfd-radius-sm); box-shadow: var(--mfd-shadow-flyout);
    padding: 2px 6px; font-size: 12px; white-space: nowrap; opacity: 0; pointer-events: none;
    transition: opacity 120ms;
  }
  .root:hover .tip { opacity: 1; }
  :host([disabled]) .root { opacity: .45; pointer-events: none; }
`
);
class Py extends v {
  static get observedAttributes() {
    return ["value", "min", "max", "step", "disabled", "hollow", "show-tip", "range"];
  }
  get value() {
    return this.getAttribute("value") ?? String(this.getNum("min", 0));
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
  _geometry() {
    const t = this.getNum("min", 0), e = this.getNum("max", 100), i = String(this.value).split(",").map(Number);
    let r = K(i[0] ?? t, t, e), s = this.has("range") ? K(i[1] ?? e, t, e) : r;
    s < r && ([r, s] = [s, r]);
    const n = this.has("hollow") ? 11 : 8, a = this.getBoundingClientRect().width || 200, d = Math.max(1, a - n * 2);
    return { min: t, max: e, a: r, b: s, pad: n, usable: d, pct: (l) => K((l - t) / (e - t || 1), 0, 1) };
  }
  html() {
    const { a: t, b: e, pad: i, usable: r, pct: s } = this._geometry(), n = (h) => `calc(${i}px + (100% - ${i * 2}px) * ${s(h)})`, a = (h) => this.has("show-tip") ? `<span class="tip" data-tip>${h}</span>` : "", d = this.has("range"), c = d ? n(t) : `${i}px`, l = d ? `calc((100% - ${i * 2}px) * ${s(e) - s(t)})` : `calc((100% - ${i * 2}px) * ${s(t)})`;
    return `<style>${x}${Iy}</style>
      <div class="root" role="slider" tabindex="0" aria-valuemin="${this.getNum("min", 0)}"
        aria-valuemax="${this.getNum("max", 100)}" aria-valuenow="${t}">
        <div class="track"></div>
        <div class="fill" style="left:${c};width:${l}"></div>
        <div class="handle" data-index="0" style="left:${n(t)}"><span class="knob"></span>${a(t)}</div>
        ${this.has("range") ? `<div class="handle" data-index="1" style="left:${n(e)}"><span class="knob"></span>${a(e)}</div>` : ""}
      </div>`;
  }
  sync(t) {
    ["range", "hollow", "show-tip", "disabled", "min", "max", "step"].includes(t) && this.render();
  }
  update() {
    this._connected && this._applyPositions();
  }
  _applyPositions() {
    const { a: t, b: e, pad: i, usable: r, pct: s } = this._geometry(), n = this.$(".fill"), a = this.$$(".handle"), d = this.$$("[data-tip]");
    if (!n || !a.length) return;
    const c = i + s(t) * r, l = i + s(e) * r, h = this.has("range");
    n.style.left = h ? `${c}px` : `${i}px`, n.style.width = `${Math.max(0, h ? l - c : c - i)}px`, a[0].style.left = `${c}px`, a[0].setAttribute("aria-valuenow", String(t)), a[1] && (a[1].style.left = `${l}px`), d.forEach((y, g) => {
      y.textContent = String(g === 0 ? t : e);
    });
  }
  _setValue(t, e) {
    const { min: i, max: r, a: s, b: n, pad: a, usable: d } = this._geometry(), c = this.getBoundingClientRect(), l = K((t - c.left - a) / d, 0, 1), h = this.getNum("step", 1) || 1, y = i + l * (r - i), g = K(Math.round(y / h) * h, i, r);
    let w = s, N = n;
    this.has("range") ? e === 0 ? w = Math.min(g, n) : N = Math.max(g, s) : w = g, this.value = this.has("range") ? `${w},${N}` : String(w), this.emit("input", { value: this.has("range") ? [w, N] : w }), this._applyPositions();
  }
  bind() {
    const t = this.$(".root");
    if (!t || this.has("disabled")) return;
    this._applyPositions();
    let e = 0;
    t.addEventListener("pointerdown", (i) => {
      if (this.has("disabled")) return;
      i.preventDefault();
      const r = i.target.closest?.(".handle");
      if (r) e = Number(r.dataset.index);
      else if (this.has("range")) {
        const a = this.$$(".handle"), d = Math.abs(i.clientX - a[0].getBoundingClientRect().left - 11), c = Math.abs(i.clientX - a[1].getBoundingClientRect().left - 11);
        e = d <= c ? 0 : 1;
      } else e = 0;
      const s = (a) => this._setValue(a.clientX, e), n = () => {
        this.removeEventListener("pointermove", s), this.removeEventListener("pointerup", n), this.removeEventListener("pointercancel", n);
        try {
          this.releasePointerCapture(i.pointerId);
        } catch {
        }
        this.emit("change", { value: this.value });
      };
      try {
        this.setPointerCapture(i.pointerId);
      } catch {
      }
      this.addEventListener("pointermove", s), this.addEventListener("pointerup", n), this.addEventListener("pointercancel", n), this._setValue(i.clientX, e);
    }), t.addEventListener("keydown", (i) => {
      const { min: r, max: s, a: n } = this._geometry(), a = this.getNum("step", 1) || 1;
      let d = n;
      if (i.key === "ArrowRight" || i.key === "ArrowUp") d = K(d + a, r, s);
      else if (i.key === "ArrowLeft" || i.key === "ArrowDown") d = K(d - a, r, s);
      else return;
      i.preventDefault(), this.value = String(d), this.emit("change", { value: d });
    }), !this._resizeObserver && typeof ResizeObserver < "u" && (this._resizeObserver = new ResizeObserver(() => this._applyPositions()), this._resizeObserver.observe(this));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._resizeObserver?.disconnect(), this._resizeObserver = null;
  }
}
m("mfd-slider", Py);
const Ty = (
  /* css */
  `
  :host { display: inline-flex; width: 130px; }
  .wrap { position: relative; width: 100%; }
  .wrap mfd-input { width: 100%; }
  .steps {
    position: absolute; right: 1px; top: 1px; bottom: 1px; width: 24px;
    display: flex; flex-direction: column; opacity: 0; transition: opacity 120ms;
  }
  .wrap:hover .steps, .wrap:focus-within .steps { opacity: 1; }
  .step {
    flex: 1; display: flex; align-items: center; justify-content: center;
    color: var(--mfd-text-secondary); background: transparent; border-radius: 2px;
  }
  .step:hover { background: var(--mfd-hover-color); color: var(--mfd-accent); }
  .step:active { background: var(--mfd-press-color); }
`
);
class Ly extends v {
  static get observedAttributes() {
    return ["value", "min", "max", "step", "decimals", "disabled"];
  }
  get value() {
    return Number(this.getAttribute("value") || 0);
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
  html() {
    const t = this.getNum("decimals", 0), e = this.value.toFixed(t);
    return `<style>${x}${Ty}</style>
      <div class="wrap">
        <mfd-input part="input" value="${e}" ${this.has("disabled") ? "disabled" : ""}></mfd-input>
        <div class="steps">
          <button class="step" data-step="1" tabindex="-1">${_("chevronUp", 12)}</button>
          <button class="step" data-step="-1" tabindex="-1">${_("chevronDown", 12)}</button>
        </div>
      </div>`;
  }
  bind() {
    const t = this.$("mfd-input"), e = (i) => {
      const r = this.getNum("min", -1 / 0), s = this.getNum("max", 1 / 0);
      this.getNum("step", 1);
      const n = this.getNum("decimals", 0), a = Number(Number(K(i, r, s)).toFixed(n));
      this.value = a, t.value = a.toFixed(n), this.emit("input", { value: a }), this.emit("change", { value: a });
    };
    t.addEventListener("input", (i) => {
      const r = parseFloat(i.detail.value);
      Number.isFinite(r) && (this.value = r, this.emit("input", { value: r }));
    }), t.addEventListener("change", (i) => e(parseFloat(i.detail.value))), this.$$(".step").forEach((i) => i.addEventListener("click", () => {
      e(this.value + Number(i.dataset.step) * (this.getNum("step", 1) || 1));
    }));
  }
}
m("mfd-spin-box", Ly);
const Kd = (
  /* css */
  `
  :host { display: inline-flex; width: 200px; }
  .root { position: relative; width: 100%; }
  .control {
    display: flex; align-items: center; width: 100%; height: 32px; padding: 0 10px;
    background: var(--mfd-surface); border: 1px solid var(--mfd-border);
    border-bottom-color: var(--mfd-border-strong); border-radius: var(--mfd-radius);
    cursor: pointer; user-select: none;
  }
  .control:hover { background: var(--mfd-surface-hover); }
  .control.open { border-color: var(--mfd-accent); box-shadow: inset 0 -1px 0 var(--mfd-accent); }
  .control input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: inherit; }
  .text { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .text.placeholder { color: var(--mfd-text-tertiary); }
  .arrow { display: inline-flex; color: var(--mfd-text-secondary); transition: transform 167ms var(--mfd-ease-fast); }
  .control.open .arrow { transform: rotate(180deg); }
  .pop {
    position: fixed; z-index: var(--mfd-z-popover); width: 200px; box-sizing: border-box;
    max-height: 280px; overflow: auto;
    padding: 4px 0; margin: 0; list-style: none; background: var(--mfd-menu-bg);
    border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius-lg);
    box-shadow: var(--mfd-shadow-flyout); animation: mfd-pop-in 150ms var(--mfd-ease-fast);
  }
  @keyframes mfd-pop-in { from { opacity: 0; transform: translateY(-4px) scale(.98); } }
  .opt { position: relative; padding: 6px 12px; cursor: pointer; white-space: nowrap; border-radius: var(--mfd-radius-sm); margin: 0 4px; }
  .opt:hover { background: var(--mfd-hover-color); }
  .opt.active { color: var(--mfd-accent); font-weight: 600; }
  /* 选中项左侧竖条：官方 Fluent 下拉的选中指示（单选）+ 多选也可用，替代/补充右侧对勾 */
  .opt.active::before {
    content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%);
    width: 3px; height: 60%; border-radius: 2px; background: var(--mfd-accent);
  }
  .opt .check { float: right; display: inline-flex; }
  /* 单选：左竖条即选中指示，隐藏右侧对勾以贴近官方 Fluent 下拉；多选保留对勾（配合竖条） */
  :host(:not([multiple])) .opt .check { display: none; }
  /* 带说明文字的选项：两行（主标题 + 灰色说明） */
  .opt.with-desc { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 7px 12px; white-space: normal; }
  .opt.with-desc .check { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); float: none; }
  .opt-desc { font-size: 12px; color: var(--mfd-text-tertiary); font-weight: 400; line-height: 1.3; }
  :host([disabled]) .control { opacity: .45; pointer-events: none; }
  /* auto-width：触发器宽度随「当前选项文本」弹性伸缩，受 --mfd-combo-max-width 限制；超长省略 */
  :host([auto-width]) { width: auto; max-width: var(--mfd-combo-max-width, 100%); }
  :host([auto-width]) .root { width: max-content; max-width: 100%; }
  :host([auto-width]) .control { width: max-content; max-width: 100%; flex-wrap: nowrap; }
  :host([auto-width]) .text { flex: 0 1 auto; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  /* 浮层宽度随「最长选项」内容撑开，不小于触发器、不超过上限 */
  :host([auto-width]) .pop { width: max-content; max-width: var(--mfd-combo-pop-max-width, 480px); }
  /* size：紧凑档位，让下拉能装进密集表单行而不溢出（需覆盖 selectStyles 的 min-height） */
  :host([size="small"]) .control { height: 26px; min-height: 26px; font-size: 12px; padding: 0 8px; }
  :host([size="compact"]) .control { height: 24px; min-height: 24px; font-size: 12px; padding: 0 8px; border-radius: var(--mfd-radius-sm); }
  /* fill：在容器（多为 flex 行）里占满剩余宽度并允许收缩 */
  :host([fill]) { flex: 1 1 0; width: auto; min-width: 0; }
`
);
class er extends v {
  static get observedAttributes() {
    return ["value", "placeholder", "disabled", "editable", "name", "auto-width"];
  }
  constructor() {
    super(), this._options = [];
  }
  get options() {
    return this._options || [];
  }
  set options(t) {
    this._options = Array.isArray(t) ? t : [], this._connected && this._rendered && this.render();
  }
  get value() {
    return this.getAttribute("value") ?? "";
  }
  set value(t) {
    this.setAttribute("value", String(t ?? ""));
  }
  _currentLabel() {
    const t = this.options.find((e) => String(e.value ?? e) === String(this.value));
    return t ? t.label ?? t.value ?? t : this.value;
  }
  html() {
    const t = this._currentLabel(), e = this.options.map((r) => {
      const s = String(r.value ?? r), n = String(r.label ?? r.value ?? r), a = f(n), d = r.desc ? `<span class="opt-desc">${f(String(r.desc))}</span>` : "";
      return `<li class="opt ${d ? "with-desc" : ""} ${s === String(this.value) ? "active" : ""}" data-value="${f(s)}" title="${a}"><span class="opt-label">${a}</span>${d}${s === String(this.value) ? `<span class="check">${_("check", 14)}</span>` : ""}</li>`;
    }).join(""), i = String(t || this.getAttribute("placeholder") || "");
    return `<style>${x}${Kd}</style>
      <div class="root">
        <div class="control" role="combobox" tabindex="0" aria-expanded="false">
          ${this.has("editable") ? `<input data-focus-id value="${f(String(t || ""))}" placeholder="${f(this.getAttribute("placeholder") || "")}" />` : `<span class="text ${t ? "" : "placeholder"}" title="${f(i)}">${f(i)}</span>`}
          <span class="arrow">${_("chevronDown", 14)}</span>
        </div>
        <ul class="pop" hidden>${e}</ul>
      </div>`;
  }
  sync(t) {
    t !== "value" && this.render();
  }
  /** 定位下拉浮层并同步 fixed 自绘滚动条 bar（跟随锚点） */
  _placePop(t, e) {
    We(t, e, { placement: this.has("auto-width") ? "bottom-end" : "bottom-start" }), this._autoScrollbar?.update();
  }
  /** 打开期间监听滚动/缩放实时重定位（与 Popover/Flyout 一致） */
  _watchPopPosition(t, e) {
    this._unwatchPopPosition(), this._reposition = () => {
      e.hidden || this._placePop(t, e);
    }, window.addEventListener("scroll", this._reposition, !0), window.addEventListener("resize", this._reposition);
  }
  _unwatchPopPosition() {
    this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition), this._reposition = null);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._unwatchPopPosition(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
  update() {
    if (!this._connected) return;
    const t = String(this._currentLabel() || ""), e = this.$("input");
    if (e)
      !(e.getRootNode()?.activeElement === e) && e.value !== t && (e.value = t);
    else {
      const i = this.$(".text");
      if (i) {
        const r = t || this.getAttribute("placeholder") || "";
        i.textContent = r, i.title = r, i.classList.toggle("placeholder", !t);
      }
    }
    this.$$(".opt").forEach((i) => {
      const r = i.dataset.value === String(this.value);
      i.classList.toggle("active", r), r && !i.querySelector(".check") ? i.insertAdjacentHTML("beforeend", `<span class="check">${_("check", 14)}</span>`) : r || i.querySelector(".check")?.remove();
    });
  }
  bind() {
    this._unwatchPopPosition();
    const t = this.$(".control"), e = this.$(".pop"), i = this.$("input"), r = () => {
      this.has("disabled") || !e.hidden || (e.hidden = !1, t.classList.add("open"), t.setAttribute("aria-expanded", "true"), e.style.width = this.has("auto-width") ? "" : `${t.getBoundingClientRect().width}px`, this._placePop(t, e), this._watchPopPosition(t, e), this._outside = qe(this, () => s(), { ignore: [e] }));
    }, s = () => {
      e.hidden = !0, t.classList.remove("open"), t.setAttribute("aria-expanded", "false"), this._unwatchPopPosition(), typeof this._outside == "function" && (this._outside(), this._outside = null);
    };
    t.addEventListener("click", (n) => {
      n.target !== i && r();
    }), t.addEventListener("keydown", (n) => {
      (n.key === "ArrowDown" || n.key === "Enter") && (n.preventDefault(), r()), n.key === "Escape" && s();
    }), i?.addEventListener("input", () => {
      this.value = i.value, this.emit("input", { value: i.value }), this.emit("update:modelValue", { value: i.value });
    }), this.$$(".opt").forEach((n) => n.addEventListener("click", () => {
      const a = n.dataset.value;
      this.value = a, i && (i.value = this.options.find((d) => String(d.value ?? d) === a)?.label ?? a), s(), this.emit("change", { value: a }), this.emit("update:modelValue", { value: a });
    })), this._autoScrollbar?.detach(), this._autoScrollbar = Jt(e, this, { vertical: !0, horizontal: !1, fixed: !0 });
  }
}
m("mfd-combo-box", er);
const Fy = (
  /* css */
  `
  .control { flex-wrap: wrap; gap: 4px; height: auto; min-height: 32px; padding: 0 10px; align-items: center; }
  .tags { display: flex; flex: 1; min-width: 0; flex-wrap: wrap; gap: 4px; align-items: center; align-self: center; }
  .tags:empty { display: none; }
  .tags mfd-tag { height: 24px; font-size: 12px; }
  .collapse-text { color: var(--mfd-text-secondary); font-size: 12px; }
  .search { flex: 1; min-width: 60px; height: 24px; align-self: center; border: 0; outline: 0; background: transparent; color: inherit; }
  .group-title { padding: 8px 12px 2px; font-size: 12px; color: var(--mfd-text-tertiary); font-weight: 600; }
  .opt { position: relative; padding-right: 36px; }
  .opt .check { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); float: none; margin: 0; }
  .opt.disabled { opacity: .45; pointer-events: none; }
  .opt.active { background: var(--mfd-press-color); }
  .opt.hover { background: var(--mfd-hover-color); }
  .empty { padding: 10px 12px; color: var(--mfd-text-tertiary); font-size: 13px; }
  .clear { display: inline-flex; opacity: .6; cursor: pointer; }
  .clear:hover { opacity: 1; }
`
);
class Zd extends er {
  static get observedAttributes() {
    return [
      "value",
      "placeholder",
      "disabled",
      "clearable",
      "multiple",
      "collapse-tags",
      "filterable",
      "allow-create",
      "default-first-option",
      "name",
      "auto-width"
    ];
  }
  constructor() {
    super(), this._groups = [], this._createdOptions = [], this._query = "", this._highlightIndex = -1, this.filterMethod = null;
  }
  get groups() {
    return this._groups || [];
  }
  set groups(t) {
    this._groups = Array.isArray(t) ? t : [], this._connected && this._rendered && this.render();
  }
  get value() {
    const t = this.getAttribute("value");
    return this.has("multiple") ? t ? t.split(",") : [] : t ?? "";
  }
  set value(t) {
    this.setAttribute("value", Array.isArray(t) ? t.join(",") : String(t ?? ""));
  }
  _allOptions() {
    const t = [];
    return this.groups.length ? this.groups.forEach((e) => (e.options || []).forEach((i) => {
      t.push({ ...i, disabled: !!(i.disabled || e.disabled), group: e.label });
    })) : this.options.forEach((e) => t.push(e)), this._createdOptions.forEach((e) => t.push(e)), t;
  }
  _selectedOptions() {
    const t = this._allOptions();
    return this.has("multiple") ? this.value.map((e) => t.find((i) => this._optionValue(i) === String(e)) || { label: String(e), value: String(e), created: !0 }) : t.filter((e) => this._isSelected(this._optionValue(e)));
  }
  _optionValue(t) {
    return String(t?.value ?? t);
  }
  _optionLabel(t) {
    return String(t?.label ?? t?.value ?? t ?? "");
  }
  _isSelected(t) {
    const e = this.value;
    return this.has("multiple") ? e.some((i) => String(i) === String(t)) : String(e) === String(t);
  }
  _optionHtml(t) {
    const e = this._optionValue(t), i = this._optionLabel(t), r = this._isSelected(e), s = typeof t.render == "function" ? t.render(i, t) : `<span class="opt-label">${f(i)}</span>`, n = !t.render && t.desc ? `<span class="opt-desc">${f(String(t.desc))}</span>` : "";
    return `<li class="opt ${n ? "with-desc" : ""} ${r ? "active" : ""} ${t.disabled ? "disabled" : ""}"
      data-value="${f(e)}" role="option" aria-selected="${r}" title="${f(String(i))}">
      ${s}${n}${r ? `<span class="check">${_("check", 14)}</span>` : ""}</li>`;
  }
  _optionsHtml() {
    const t = this._query, e = t.toLowerCase(), i = this._allOptions(), r = i.filter((l) => !l.created), s = (l) => typeof this.filterMethod == "function" ? this.filterMethod(t, l) : this._optionLabel(l).toLowerCase().includes(e), n = t && this.has("filterable") ? r.filter(s) : i, a = r.some((l) => this._optionLabel(l) === t);
    let c = this.has("filterable") && this.has("allow-create") && t !== "" && !a ? `<li class="opt" data-value="${f(t)}" data-created="1" role="option">${f(t)}</li>` : "";
    return this.groups.length ? c += this.groups.map((l) => {
      const h = (l.options || []).filter((y) => !t || !this.has("filterable") || s(y));
      return h.length ? `<li class="group-title">${f(l.label || "")}</li>${h.map((y) => this._optionHtml(y)).join("")}` : "";
    }).join("") : n.length && (c += n.map((l) => this._optionHtml(l)).join("")), c || '<li class="empty">无匹配数据</li>';
  }
  html() {
    const t = this._selectedOptions(), e = this.has("multiple"), i = this.getAttribute("placeholder") || "请选择";
    let r = "";
    if (e) {
      const n = !this.has("collapse-tags") || t.length <= 1, a = n ? t : t.slice(0, 1), d = a.map((h) => `<mfd-tag closable data-value="${f(this._optionValue(h))}">${f(this._optionLabel(h))}</mfd-tag>`).join(""), c = n ? "" : `<span class="collapse-text">+${t.length - a.length}</span>`, l = this.has("filterable") || this.has("allow-create") ? `<input class="search" data-focus-id placeholder="${f(i)}" />` : "";
      r = `<span class="tags">${d}${c}</span>${l}`;
    } else if (this.has("filterable") || this.has("allow-create")) {
      const n = t.length ? this._optionLabel(t[0]) : "";
      r = `<input class="search" data-focus-id value="${f(n)}" placeholder="${f(i)}" />`;
    } else {
      const n = t.length ? String(this._optionLabel(t[0])) : String(i);
      r = `<span class="text ${t.length ? "" : "placeholder"}" title="${f(n)}">${f(n)}</span>`;
    }
    const s = this.has("clearable") && !e && t.length ? `<span class="clear" data-clear role="button" aria-label="清空">${_("close", 12)}</span>` : "";
    return `<style>${x}${Kd}${Fy}</style>
      <div class="root">
        <div class="control" role="combobox" tabindex="0" aria-expanded="false">
          ${r}${s}<span class="arrow">${_("chevronDown", 14)}</span>
        </div>
        <ul class="pop" hidden>${this._optionsHtml()}</ul>
      </div>`;
  }
  update() {
    !this._connected || !this._rendered || this._suppressUpdate || this.render();
  }
  bind() {
    this._unwatchPopPosition();
    const t = this.$(".control"), e = this.$(".pop"), i = this.$(".search");
    if (!t || !e) return;
    const r = () => {
      this.has("disabled") || !e.hidden || (e.hidden = !1, t.classList.add("open"), t.setAttribute("aria-expanded", "true"), e.style.width = this.has("auto-width") ? "" : `${t.getBoundingClientRect().width}px`, this._placePop(t, e), this._watchPopPosition(t, e), this._outside = qe(this, () => s(), { ignore: [e] }));
    }, s = () => {
      e.hidden = !0, t.classList.remove("open"), t.setAttribute("aria-expanded", "false"), this._unwatchPopPosition(), typeof this._outside == "function" && (this._outside(), this._outside = null);
    }, n = () => this.matches(":focus-within") || !!this.shadowRoot?.activeElement || this.contains(document.activeElement), a = () => setTimeout(() => {
      n() || s();
    }, 150);
    t.addEventListener("focusout", a), this._autoScrollbar?.detach(), this._autoScrollbar = Jt(e, this, { vertical: !0, horizontal: !1, fixed: !0 });
    const d = () => {
      e.innerHTML = this._optionsHtml(), this._applyHighlight(e), this._bindOptions(e, s), this._autoScrollbar?.update();
    }, c = (l, h = {}) => {
      this._suppressUpdate = !0, this.value = l, this._suppressUpdate = !1, this.emit("change", { value: this.value, ...h }), this.emit("update:modelValue", { value: this.value }), this._query = "", this.has("multiple") && (this._reopenAfterRender = !0), this.render(), this._restoreAfterRender();
    };
    t.addEventListener("click", (l) => {
      l.target.closest("[data-clear]") || l.target.closest("mfd-tag") || l.target === i || r();
    }), t.addEventListener("keydown", (l) => {
      (l.key === "ArrowDown" || l.key === "Enter") && (l.preventDefault(), r()), l.key === "Escape" && s();
    }), this.$("[data-clear]")?.addEventListener("click", (l) => {
      l.stopPropagation(), c("", { cleared: !0 }), this.emit("clear", {});
    }), this.$$("mfd-tag[data-value]").forEach((l) => {
      l.addEventListener("close", () => {
        const h = this.value.filter((y) => String(y) !== l.dataset.value);
        c(h, { removed: l.dataset.value }), this.emit("remove-tag", { value: l.dataset.value });
      });
    }), i && (i.addEventListener("input", () => {
      this._query = i.value, r(), d(), this._highlightIndex = this.has("default-first-option") ? 0 : -1, this._applyHighlight(e);
    }), i.addEventListener("focus", r), i.addEventListener("keydown", (l) => {
      const h = this.$$(".opt:not(.disabled)", e);
      if (l.key === "ArrowDown") {
        if (l.preventDefault(), r(), !h.length) return;
        this._highlightIndex = (this._highlightIndex + 1) % h.length, this._applyHighlight(e);
      } else if (l.key === "ArrowUp") {
        if (l.preventDefault(), r(), !h.length) return;
        this._highlightIndex = (this._highlightIndex - 1 + h.length) % h.length, this._applyHighlight(e);
      } else if (l.key === "Enter") {
        if (l.preventDefault(), e.hidden) {
          r();
          return;
        }
        this.$$(".opt:not(.disabled)", e)[this._highlightIndex]?.click();
      } else l.key === "Escape" && s();
    })), this._bindOptions(e, s), this._reopenAfterRender && (this._reopenAfterRender = !1, r());
  }
  _restoreAfterRender() {
    if (!this.has("multiple")) return;
    (this.$(".search") || this.$(".control"))?.focus();
  }
  _applyHighlight(t) {
    this.$$(".opt:not(.disabled)", t).forEach((i, r) => i.classList.toggle("hover", r === this._highlightIndex));
  }
  _bindOptions(t, e) {
    const i = this.$$(".opt:not(.disabled)", t);
    i.forEach((r) => {
      r.addEventListener("mouseenter", () => {
        this._highlightIndex = i.indexOf(r), this._applyHighlight(t);
      }), r.addEventListener("click", () => {
        const s = r.dataset.created ? { label: r.dataset.value, value: r.dataset.value, created: !0 } : this._allOptions().find((n) => this._optionValue(n) === r.dataset.value);
        s && this._choose(s, e, null);
      });
    });
  }
  _choose(t, e, i) {
    const r = this._optionValue(t);
    t.created && !this._createdOptions.some((n) => this._optionValue(n) === r) && this._createdOptions.push({ label: r, value: r, created: !0 });
    const s = i || ((n, a) => {
      this._suppressUpdate = !0, this.value = n, this._suppressUpdate = !1, this.emit("change", { value: this.value, ...a }), this.emit("update:modelValue", { value: this.value }), this._query = "", this.has("multiple") && (this._reopenAfterRender = !0), this.render(), this._restoreAfterRender();
    });
    if (this.has("multiple") || e?.(), this.has("multiple")) {
      const n = this.value, a = n.some((d) => String(d) === r) ? n.filter((d) => String(d) !== r) : [...n, r];
      s(a, { selected: r });
    } else
      s(r, { selected: r });
  }
}
m("mfd-select", Zd);
const Hy = (
  /* css */
  `
  :host { display: inline-flex; flex: none; white-space: nowrap; }
  .tag {
    display: inline-flex; align-items: center; gap: 5px; height: 24px; padding: 0 8px;
    white-space: nowrap;
    border-radius: var(--mfd-radius-sm); font-size: 12px;
    background: var(--mfd-surface-active); border: 1px solid var(--mfd-border); color: var(--mfd-text);
  }
  :host([type="accent"]) .tag { background: var(--mfd-accent); border-color: var(--mfd-accent); color: #fff; }
  :host([type="success"]) .tag { background: var(--mfd-success-bg); color: var(--mfd-success-fg); border-color: transparent; }
  :host([type="warning"]) .tag { background: var(--mfd-warning-bg); color: var(--mfd-warning-fg); border-color: transparent; }
  :host([type="error"]) .tag { background: var(--mfd-error-bg); color: var(--mfd-error-fg); border-color: transparent; }
  .close { display: inline-flex; cursor: pointer; opacity: .6; }
  .close:hover { opacity: 1; }
`
);
class Oy extends v {
  static get observedAttributes() {
    return ["type", "closable"];
  }
  html() {
    return `<style>${x}${Hy}</style>
      <span class="tag"><slot></slot>${this.has("closable") ? `<span class="close" role="button" aria-label="移除">${_("close", 11)}</span>` : ""}</span>`;
  }
  bind() {
    this.$(".close")?.addEventListener("click", () => {
      this.emit("close", {}), this.remove();
    });
  }
}
m("mfd-tag", Oy);
const Ry = (
  /* css */
  `
  :host { display: inline-flex; vertical-align: middle; }
  .badge {
    display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px;
    padding: 0 5px; border-radius: var(--mfd-radius-pill); font-size: 11px; font-weight: 600;
    background: var(--mfd-accent); color: #fff; line-height: 1;
  }
  :host([type="dot"]) .badge { min-width: 8px; width: 8px; height: 8px; padding: 0; }
  :host([type="success"]) .badge { background: var(--mfd-success-fg); }
  :host([type="warning"]) .badge { background: var(--mfd-warning-fg); color: #1a1a1a; }
  :host([type="error"]) .badge { background: var(--mfd-error-fg); }
  :host([type="info"]) .badge { background: #5b5fc7; }
`
);
class Hn extends v {
  static get observedAttributes() {
    return ["value", "type"];
  }
  html() {
    return `<style>${x}${Ry}</style><span class="badge">${this.has("type") && this.getAttribute("type") === "dot" ? "" : f(this.getAttribute("value") || "")}</span>`;
  }
}
m("mfd-info-badge", Hn);
const Dy = (
  /* css */
  `
  :host { display: inline-flex; }
  .avatar {
    display: inline-flex; align-items: center; justify-content: center; overflow: hidden;
    width: var(--mfd-avatar-size, 36px); height: var(--mfd-avatar-size, 36px);
    border-radius: 50%; background: var(--mfd-accent);
    color: #fff; font-size: var(--mfd-avatar-font-size, 14px); font-weight: 600; user-select: none; flex: none;
  }
  .avatar img { width: 100%; height: 100%; object-fit: cover; }
  :host([shape="square"]) .avatar { border-radius: var(--mfd-radius); }
  :host([size="small"]) { --mfd-avatar-size: 28px; --mfd-avatar-font-size: 12px; }
  :host([size="large"]) { --mfd-avatar-size: 48px; --mfd-avatar-font-size: 18px; }
`
);
class Jd extends v {
  static get observedAttributes() {
    return ["src", "text", "size", "shape"];
  }
  html() {
    const t = this.getAttribute("src"), e = this.getAttribute("text") || "", i = parseFloat(this.getAttribute("size")), s = Number.isFinite(i) && !["small", "large"].includes(this.getAttribute("size")) ? `--mfd-avatar-size:${i}px;--mfd-avatar-font-size:${Math.max(9, Math.round(i * 0.5))}px;` : "";
    return `<style>${x}${Dy}</style>
      <span class="avatar" ${s ? `style="${s}"` : ""}>${t ? `<img src="${f(t)}" alt="${f(e)}" />` : f(e.slice(0, 2))}</span>`;
  }
}
m("mfd-avatar", Jd);
class Vy extends v {
  static get observedAttributes() {
    return ["direction", "dashed"];
  }
  html() {
    const t = this.getAttribute("direction") === "vertical";
    return `<style>${x}
      :host { display: ${t ? "inline-flex" : "block"}; width: ${t ? "1px" : "100%"}; height: ${t ? "100%" : "1px"}; }
      .line { width: 100%; height: 100%; border-top: 1px ${this.has("dashed") ? "dashed" : "solid"} var(--mfd-border); }
      :host([direction="vertical"]) .line { border-top: 0; border-left: 1px ${this.has("dashed") ? "dashed" : "solid"} var(--mfd-border); }
    </style><div class="line" role="separator"></div>`;
  }
}
m("mfd-divider", Vy);
class Qd extends v {
  static get observedAttributes() {
    return ["value", "indeterminate", "size", "stroke-width"];
  }
  html() {
    const t = this.getNum("size", 36), e = this.getNum("stroke-width", 4), i = (t - e) / 2, r = 2 * Math.PI * i, s = K(this.getNum("value", 0), 0, 100), n = this.has("indeterminate"), a = n ? r * 0.25 : r * s / 100;
    return `<style>${x}
      :host { display: inline-flex; width: ${t}px; height: ${t}px; }
      svg { width: 100%; height: 100%; transform: rotate(-90deg); }
      .bg { fill: none; stroke: var(--mfd-surface-active); stroke-width: ${e}; }
      .fg { fill: none; stroke: var(--mfd-accent); stroke-width: ${e}; stroke-linecap: round;
            stroke-dasharray: ${a} ${r}; transition: stroke-dasharray 150ms var(--mfd-ease-fast); }
      ${n ? `@keyframes mfd-ring { 0% { stroke-dashoffset: ${r}; } 100% { stroke-dashoffset: 0; } }
      .fg { animation: mfd-ring 1s linear infinite; }` : ""}
    </style>
    <svg viewBox="0 0 ${t} ${t}" role="progressbar" aria-valuenow="${s}">
      <circle class="bg" cx="${t / 2}" cy="${t / 2}" r="${i}"></circle>
      <circle class="fg" cx="${t / 2}" cy="${t / 2}" r="${i}"></circle>
    </svg>`;
  }
}
m("mfd-progress-ring", Qd);
class tc extends v {
  static get observedAttributes() {
    return ["value", "indeterminate", "height", "show-text"];
  }
  html() {
    const t = K(this.getNum("value", 0), 0, 100), e = this.getNum("height", 4), i = this.has("indeterminate");
    return `<style>${x}
      :host { display: block; width: 100%; }
      .row { display: flex; align-items: center; gap: 10px; }
      .track { position: relative; flex: 1; height: ${e}px; border-radius: ${e / 2}px;
               background: var(--mfd-surface-active); overflow: hidden; }
      .fill { height: 100%; width: ${i ? "35%" : `${t}%`}; border-radius: inherit;
              background: var(--mfd-accent); transition: width 150ms var(--mfd-ease-fast); }
      ${i ? `@keyframes mfd-bar { 0% { transform: translateX(-110%); } 100% { transform: translateX(390%); } }
      .fill { animation: mfd-bar 1.4s var(--mfd-ease-fast) infinite; }` : ""}
      .pct { font-size: 12px; color: var(--mfd-text-secondary); min-width: 34px; text-align: right; }
    </style>
    <div class="row">
      <div class="track" role="progressbar" aria-valuenow="${t}"><div class="fill"></div></div>
      ${this.has("show-text") && !i ? `<span class="pct">${Math.round(t)}%</span>` : ""}
    </div>`;
  }
}
m("mfd-progress-bar", tc);
class jy extends v {
  static get observedAttributes() {
    return ["size", "label"];
  }
  html() {
    const t = this.getNum("size", 24);
    return `<style>${x}
      :host { display: inline-flex; align-items: center; gap: 8px; }
      .spin { width: ${t}px; height: ${t}px; border-radius: 50%;
        border: ${Math.max(2, t / 10)}px solid var(--mfd-surface-active);
        border-top-color: var(--mfd-accent); animation: mfd-loading .8s linear infinite; }
      @keyframes mfd-loading { to { transform: rotate(360deg); } }
    </style><span class="spin" role="status"></span><span><slot>${f(this.getAttribute("label") || "")}</slot></span>`;
  }
}
m("mfd-loading", jy);
const Wy = (
  /* css */
  `
  :host { display: block; }
  .card {
    position: relative; border-radius: var(--mfd-card-radius, 10px); background: var(--mfd-card-bg);
    border: 1px solid var(--mfd-border); overflow: hidden;
    transition: box-shadow 150ms var(--mfd-ease-fast), transform 150ms var(--mfd-ease-fast), background-color 150ms var(--mfd-ease-fast);
  }
  :host([elevated]) .card, :host([clickable]) .card { box-shadow: var(--mfd-shadow-card); }
  :host([clickable]) .card { cursor: pointer; }
  :host([clickable]) .card:hover { box-shadow: 0 8px 42px var(--mfd-shadow-color); transform: translateY(-1px); }
  /* flat：扁平化卡片（无阴影、小圆角、hover 仅变色），适合文件夹入口等按钮化场景 */
  :host([flat]) .card { --mfd-card-radius: 4px; box-shadow: none; }
  :host([flat][clickable]) .card:hover { box-shadow: none; transform: none; background: var(--mfd-hover-color); border-color: var(--mfd-border-strong); }
  .header { padding: 14px 18px 0; font-size: 15px; font-weight: 600; }
  .body { padding: 14px 18px; }
  :host([no-padding]) .body { padding: 0; }
`
);
class si extends v {
  static get observedAttributes() {
    return ["elevated", "clickable", "header", "no-padding", "flat"];
  }
  html() {
    const t = this.getAttribute("header");
    return `<style>${x}${Wy}</style>
      <div class="card" part="card">
        ${t ? `<div class="header">${f(t)}</div>` : ""}
        <div class="body" part="body"><slot></slot></div>
      </div>`;
  }
  bind() {
    this.has("clickable") && this.$(".card").addEventListener("click", (t) => this.emit("mfd-click", { originalEvent: t }));
  }
}
m("mfd-card", si);
const qy = (
  /* css */
  `
  :host { display: block; }
  .list { display: block; border-radius: 7px; overflow: hidden; }
`
);
class ec extends v {
  html() {
    return `<style>${x}${qy}</style><div class="list" role="list"><slot></slot></div>`;
  }
  clearSelection() {
    this.querySelectorAll("mfd-list-item[selected]").forEach((t) => t.removeAttribute("selected")), this.emit("change", { value: null, selected: !1 });
  }
}
m("mfd-list", ec);
const Xy = (
  /* css */
  `
  :host { display: block; }
  .item {
    display: flex; align-items: center; gap: 10px; height: 35px; padding: 0 11px;
    border-radius: var(--mfd-radius); color: var(--mfd-text); cursor: default;
    transition: background-color 120ms var(--mfd-ease-fast);
  }
  .item.clickable { cursor: pointer; }
  .item:hover { background: var(--mfd-hover-color); }
  .item.selected { background: var(--mfd-press-color); }
  .item.disabled { opacity: .45; cursor: not-allowed; }
  .item .content { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`
);
class Uy extends v {
  static get observedAttributes() {
    return ["selected", "disabled", "clickable"];
  }
  html() {
    return `<style>${x}${Xy}</style>
      <div class="item ${this.has("clickable") ? "clickable" : ""} ${this.has("selected") ? "selected" : ""} ${this.has("disabled") ? "disabled" : ""}"
        role="listitem" tabindex="0">
        <span class="content"><slot></slot></span>
      </div>`;
  }
  bind() {
    if (!this.has("clickable")) return;
    const t = () => {
      if (this.has("disabled")) return;
      const e = this.has("selected");
      if (e)
        this.removeAttribute("selected");
      else {
        const r = this.closest("mfd-list");
        r?.has("multiple") || r?.querySelectorAll("mfd-list-item[selected]").forEach((s) => {
          s !== this && s.removeAttribute("selected");
        }), this.setAttribute("selected", "");
      }
      const i = { value: this.getAttribute("value"), selected: !e };
      this.emit("select", i), this.emit("change", i);
    };
    this.$(".item").addEventListener("click", t), this.$(".item").addEventListener("keydown", (e) => {
      e.key === "Enter" && t();
    });
  }
}
m("mfd-list-item", Uy);
const Gy = (
  /* css */
  `
  :host { display: block; width: 100%; }
  .table-host { position: relative; width: 100%; height: 100%; }
  .table-scroll { width: 100%; height: 100%; overflow: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  thead th {
    height: 33px; padding: 0 16px; text-align: left; font-weight: 600;
    color: var(--mfd-text-secondary); border-bottom: 1px solid var(--mfd-border);
    background: var(--mfd-surface-active); white-space: nowrap;
  }
  tbody td { height: 35px; padding: 0 16px; border-bottom: 1px solid var(--mfd-border-subtle); white-space: nowrap; }
  /* wrap：长文本单元格换行（如插件简介），并把高度交给内容 */
  tbody td.wrap { white-space: normal; min-width: 200px; padding-top: 8px; padding-bottom: 8px; }
  tbody tr { transition: background-color 120ms; }
  tbody tr:hover { background: var(--mfd-hover-color); }
  tbody tr.selected { background: var(--mfd-press-color); }
  .cell-content { display: flex; align-items: center; gap: 8px; }
  td.wrap .cell-content { align-items: flex-start; white-space: normal; }
`
);
class oc extends v {
  static get observedAttributes() {
    return ["row-key", "striped"];
  }
  constructor() {
    super(), this.columns = [], this.data = [], this.selectedKeys = [];
  }
  setColumns(t) {
    this.columns = t || [], this._rendered && this.update();
  }
  setData(t) {
    this.data = t || [], this._rendered && this.update();
  }
  html() {
    const t = this.columns, e = t.map((s) => `<th style="${s.width ? `width:${s.width}` : ""}">${f(s.title ?? s.label ?? "")}</th>`).join(""), i = this.getAttribute("row-key") || "id", r = this.data.map((s, n) => {
      const a = this.selectedKeys.includes(s[i]), d = t.map((c) => {
        const l = s[c.key ?? c.dataIndex], h = c.render ? c.render(l, s, n) : f(String(l ?? ""));
        return `<td class="${c.wrap ? "wrap" : ""}" style="${c.width ? `width:${c.width}` : ""}"><div class="cell-content">${h}</div></td>`;
      }).join("");
      return `<tr data-index="${n}" class="${a ? "selected" : ""}">${d}</tr>`;
    }).join("");
    return `<style>${x}${Gy}</style>
      <div class="table-host"><div class="table-scroll"><table><thead><tr>${e}</tr></thead><tbody>${r}</tbody></table></div></div>`;
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = Jt(this.$(".table-scroll"), this.$(".table-host"), { vertical: !0, horizontal: !0 }), this.$$("tbody tr").forEach((t) => t.addEventListener("click", () => {
      const e = Number(t.dataset.index), i = this.getAttribute("row-key") || "id", r = this.data[e]?.[i];
      this.selectedKeys = [r], this.emit("row-click", { row: this.data[e], index: e }), this.update();
    })), this.$$("tbody [data-act]").forEach((t) => t.addEventListener("click", (e) => {
      e.stopPropagation();
      const i = t.closest("tr"), r = Number(i?.dataset.index);
      this.emit("cell-action", { act: t.dataset.act, row: this.data[r], index: r });
    }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
m("mfd-table", oc);
const Yy = (
  /* css */
  `
  :host { display: block; }
  .node-row {
    display: flex; align-items: center; height: 30px; padding-right: 8px; border-radius: var(--mfd-radius);
    cursor: pointer; user-select: none; font-size: 14px;
  }
  .node-row:hover { background: var(--mfd-hover-color); }
  .node-row.selected { background: var(--mfd-press-color); }
  .toggle { width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center; flex: none;
            color: var(--mfd-text-secondary); transition: transform 167ms var(--mfd-ease-fast); }
  .toggle.open { transform: rotate(90deg); }
  .toggle.leaf { visibility: hidden; }
  .icon { display: inline-flex; margin-right: 6px; color: var(--mfd-text-secondary); }
  .label { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .children { overflow: hidden; }
  .children.hidden { display: none; }
`
);
class ic extends v {
  static get observedAttributes() {
    return ["selected-key"];
  }
  constructor() {
    super(), this.data = [];
  }
  setData(t) {
    this.data = t || [], this._rendered && this.update();
  }
  html() {
    const t = (e, i = 0, r = "") => e.map((s, n) => {
      const a = `${r}${n}`, d = Array.isArray(s.children) && s.children.length > 0, c = s.expanded !== !1;
      return `<div class="node">
        <div class="node-row ${String(this.getAttribute("selected-key") ?? "") === String(s.key ?? s.label) ? "selected" : ""}" data-path="${a}" data-key="${f(String(s.key ?? s.label))}" style="padding-left:${i * 16 + 4}px">
          <span class="toggle ${d ? "" : "leaf"} ${c ? "open" : ""}" data-toggle="${a}">${_("chevronRight", 13)}</span>
          <span class="icon">${_(s.icon || (d ? "folder" : "file"), 15)}</span>
          <span class="label">${f(String(s.label ?? ""))}</span>
        </div>
        <div class="children ${c ? "" : "hidden"}" data-children="${a}">
          ${d ? t(s.children, i + 1, `${a}-`) : ""}
        </div>
      </div>`;
    }).join("");
    return `<style>${x}${Yy}</style><div class="tree" role="tree">${t(this.data)}</div>`;
  }
  bind() {
    this.$$(".toggle[data-toggle]").forEach((t) => t.addEventListener("click", (e) => {
      e.stopPropagation(), this.$(`[data-children="${t.dataset.toggle}"]`)?.classList.toggle("hidden"), t.classList.toggle("open");
    })), this.$$(".node-row").forEach((t) => t.addEventListener("click", () => {
      this.setAttribute("selected-key", t.dataset.key), this.emit("select", { key: t.dataset.key, label: t.querySelector(".label")?.textContent });
    }));
  }
}
m("mfd-tree", ic);
class rc extends v {
  static get observedAttributes() {
    return ["value", "count", "vertical"];
  }
  html() {
    const t = Math.max(1, this.getNum("count", 5)), e = K(this.getNum("value", 0), 0, t - 1), i = Array.from({ length: t }, (r, s) => `<button class="pip ${s === e ? "active" : ""}" data-index="${s}" aria-label="第 ${s + 1} 页"></button>`).join("");
    return `<style>${x}
      :host { display: inline-flex; }
      .pips { display: flex; gap: 8px; align-items: center; }
      :host([vertical]) .pips { flex-direction: column; }
      .pip { width: 6px; height: 6px; border-radius: 50%; background: var(--mfd-text-disabled);
             padding: 0; transition: all 200ms var(--mfd-ease-fast); }
      .pip:hover { background: var(--mfd-text-secondary); transform: scale(1.2); }
      .pip.active { background: var(--mfd-accent); width: 14px; border-radius: 3px; }
      :host([vertical]) .pip.active { width: 6px; height: 14px; }
    </style><div class="pips" role="tablist">${i}</div>`;
  }
  bind() {
    this.$$(".pip").forEach((t) => t.addEventListener("click", () => {
      this.value = Number(t.dataset.index), this.emit("change", { value: this.value });
    }));
  }
  get value() {
    return this.getNum("value", 0);
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
}
m("mfd-pager", rc);
class Ky extends v {
  static get observedAttributes() {
    return ["value", "nowrap"];
  }
  constructor() {
    super(), this._items = [];
  }
  get items() {
    return this._items || [];
  }
  set items(t) {
    this._items = Array.isArray(t) ? t : [], this._connected && this._rendered && this.render();
  }
  get value() {
    const t = this.getAttribute("value");
    if (t !== null) return t;
    const e = this.items[this.items.length - 1];
    return String(e?.value ?? this.items.length - 1);
  }
  set value(t) {
    this.setAttribute("value", String(t ?? ""));
  }
  html() {
    const t = this.items.map((e, i, r) => {
      const s = e.label ?? e.title ?? e, n = String(e.value ?? i), a = n === String(this.value);
      return `<span class="crumb ${a ? "current" : ""}" data-index="${i}" data-value="${f(n)}"
        ${a ? 'aria-current="page"' : 'role="link" tabindex="0"'}>${f(String(s))}</span>
        ${i < r.length - 1 ? `<span class="sep">${_("chevronRight", 12)}</span>` : ""}`;
    }).join("");
    return `<style>${x}
      :host { display: block; }
      .crumbs { display: flex; align-items: center; gap: 4px; font-size: 14px; flex-wrap: wrap; }
      :host([nowrap]) .crumbs { flex-wrap: nowrap; overflow: hidden; }
      :host([nowrap]) .crumb { white-space: nowrap; }
      .crumb { color: var(--mfd-text-secondary); cursor: default; }
      .crumb[role="link"] { cursor: pointer; }
      .crumb[role="link"]:hover { color: var(--mfd-accent); text-decoration: underline; }
      .crumb.current { color: var(--mfd-text); }
      .sep { display: inline-flex; color: var(--mfd-text-tertiary); }
    </style><nav class="crumbs" aria-label="面包屑">${t}<slot></slot></nav>`;
  }
  bind() {
    this.$$('.crumb[role="link"]').forEach((t) => {
      const e = () => {
        const i = Number(t.dataset.index), r = this.items[i];
        this.value = t.dataset.value;
        const s = { index: i, value: this.value, item: r };
        this.emit("select", s), this.emit("change", s), this.emit("input", { value: this.value });
      };
      t.addEventListener("click", e), t.addEventListener("keydown", (i) => {
        (i.key === "Enter" || i.key === " ") && (i.preventDefault(), e());
      });
    });
  }
}
m("mfd-breadcrumb", Ky);
class Zy extends v {
  static get observedAttributes() {
    return ["expanded", "title"];
  }
  html() {
    const t = this.has("expanded");
    return `<style>${x}
      :host { display: block; border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius); background: var(--mfd-card-bg); }
      .head { display: flex; align-items: center; gap: 8px; min-height: 38px; padding: 0 12px; cursor: pointer; user-select: none; }
      .head:hover { background: var(--mfd-hover-color); }
      .title { flex: 1; font-weight: 600; }
      .arrow { display: inline-flex; transition: transform 200ms var(--mfd-ease-fast); }
      .arrow.open { transform: rotate(180deg); }
      .body { display: grid; grid-template-rows: ${t ? "1fr" : "0fr"}; transition: grid-template-rows 200ms var(--mfd-ease-fast); }
      .body > div { overflow: hidden; }
      .inner { padding: 0 12px; }
      .body.open .inner { padding: 0 12px 12px; }
    </style>
      <div class="head"><span class="title">${f(this.getAttribute("title") || "")}</span><span class="arrow ${t ? "open" : ""}">${_("chevronDown", 15)}</span></div>
      <div class="body ${t ? "open" : ""}"><div><div class="inner"><slot></slot></div></div></div>`;
  }
  bind() {
    this.$(".head").addEventListener("click", () => {
      this.toggleAttribute("expanded", !this.has("expanded")), this.emit("change", { expanded: this.has("expanded") });
    });
  }
}
m("mfd-expander", Zy);
class sc extends v {
  static get observedAttributes() {
    return ["value", "transition"];
  }
  html() {
    const t = Array.from(this.children).filter((r) => r.tagName?.toLowerCase() === "mfd-stacked-item"), e = K(this.getNum("value", 0), 0, Math.max(0, t.length - 1)), i = t.map((r, s) => `
      <div class="page ${s === e ? "active" : ""}" data-index="${s}"><slot name="page-${s}"></slot></div>`).join("");
    return `<style>${x}
      :host { display: block; position: relative; }
      .page { position: absolute; inset: 0; opacity: 0; transform: translateY(12px); pointer-events: none;
              transition: opacity 200ms var(--mfd-ease-fast), transform 200ms var(--mfd-ease-fast); }
      .page.active { position: relative; opacity: 1; transform: none; pointer-events: auto; }
      :host([transition="drill"]) .page:not(.active) { transform: translateX(24px); }
    </style><div class="pages">${i}</div>`;
  }
}
m("mfd-stacked", sc);
Object.assign(sc.prototype, {
  connectedCallback() {
    v.prototype.connectedCallback.call(this), Array.from(this.children).forEach((o, t) => o.setAttribute("slot", `page-${t}`));
  }
});
class Jy extends v {
  connectedCallback() {
  }
}
m("mfd-stacked-item", Jy);
class nc extends v {
  static get observedAttributes() {
    return ["gutter"];
  }
  html() {
    return `<style>${x}
      :host { display: block; }
      .scroll-host { position: relative; width: 100%; height: 100%; }
      .scroll { height: 100%; width: 100%; overflow: auto; }
      /* gutter：为自绘滚动条预留右侧空间，避免贴边按钮/元素被滚动条覆盖 */
      :host([gutter]) .scroll { padding-right: 10px; }
    </style><div class="scroll-host"><div class="scroll" part="scroll"><slot></slot></div></div>`;
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = Jt(this.$(".scroll"), this.$(".scroll-host"), { vertical: !0, horizontal: !0, gutter: !0, persist: { vertical: !0 } });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
m("mfd-scroller", nc);
class On extends v {
  static get observedAttributes() {
    return ["value", "vertical"];
  }
  html() {
    const t = this.has("vertical"), e = Array.from(this.children).filter((i) => i.tagName?.toLowerCase() === "mfd-flip-item").length || 3;
    return `<style>${x}
      :host { display: inline-flex; position: relative; }
      .stage { width: 240px; height: 160px; overflow: hidden; border-radius: var(--mfd-radius); background: var(--mfd-surface-active); }
      .nav { position: absolute; inset: 0; display: flex; align-items: center; justify-content: space-between; pointer-events: none; }
      .nav button { pointer-events: auto; width: 28px; height: 28px; margin: 6px; border-radius: 50%;
        background: var(--mfd-surface); border: 1px solid var(--mfd-border); display: inline-flex;
        align-items: center; justify-content: center; opacity: 0; transition: opacity 150ms; }
      :host(:hover) .nav button { opacity: 1; }
      .nav button:hover { background: var(--mfd-surface-hover); }
      .dots { position: absolute; bottom: 8px; left: 0; right: 0; display: flex; justify-content: center; gap: 6px; }
      .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--mfd-text-disabled); }
      .dot.active { background: var(--mfd-accent); }
    </style>
      <div class="stage" part="stage"><slot></slot></div>
      <div class="nav">
        <button data-prev aria-label="上一项">${_(t ? "chevronUp" : "chevronLeft", 15)}</button>
        <button data-next aria-label="下一项">${_(t ? "chevronDown" : "chevronRight", 15)}</button>
      </div>
      <div class="dots">${Array.from({ length: e }, (i, r) => `<span class="dot ${r === this.getNum("value", 0) ? "active" : ""}"></span>`).join("")}</div>`;
  }
  bind() {
    const t = this.$$(".dot").length, e = (i) => {
      const r = (this.getNum("value", 0) + i + t) % t;
      this.value = r, this.emit("change", { value: r });
    };
    this.$("[data-prev]")?.addEventListener("click", () => e(-1)), this.$("[data-next]")?.addEventListener("click", () => e(1));
  }
  get value() {
    return this.getNum("value", 0);
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
}
m("mfd-flip-view", On);
class Qy extends v {
}
m("mfd-flip-item", Qy);
const t1 = (
  /* css */
  `
  :host { display: block; height: 100%; }
  .nav {
    display: flex; flex-direction: column; height: 100%; padding: 4px;
    background: var(--mfd-nav-bg); border-right: 1px solid var(--mfd-nav-border);
    border-radius: 7px; overflow: hidden;
  }
  /* 默认：top/bottom 固定，upper(main) 自适应高度并在放不下时滚动 */
  .top, .bottom { flex: none; display: flex; flex-direction: column; gap: 2px; }
  /* bottom-gap：底部组距容器底边的留白（默认 0，保持贴底）；用 CSS 变量按场景覆盖 */
  .bottom { padding-bottom: var(--mfd-nav-bottom-gap, 0); }
  .upper { flex: 1; min-height: 0; display: flex; flex-direction: column; overflow-y: auto; overflow-x: hidden; }
  .main { flex: none; }
  :host([display-mode="compact"]) .nav { width: var(--mfd-nav-compact-width, 48px); }
  :host([display-mode="top"]) .nav { flex-direction: row; align-items: center; border-right: 0; border-bottom: 1px solid var(--mfd-nav-border); height: auto; }
  :host([display-mode="top"]) .upper { overflow: visible; display: flex; flex-direction: row; align-items: center; }
  :host([display-mode="top"]) .main { display: flex; }
  :host([display-mode="top"]) .top, :host([display-mode="top"]) .bottom { flex-direction: row; }
  /* rail：桌面应用左侧图标栏（图标在上、文字在下） */
  :host([display-mode="rail"]) .nav { width: 64px; padding: 4px 2px; }
  /* flat：嵌入应用外壳（侧栏、窗口）时去掉自带底板与圆角 */
  :host([flat]) .nav { background: transparent; border-radius: 0; padding: 0; }
  :host([flat][borderless]) .nav { border-right-color: transparent; }
  /* sticky 效果：导航自身不滚动（交给外部容器）；用 flex 弹性间隔让上下两组「拼合为一体」——
     容器够高时 upper 撑开、bottom 自然落底；不够高时 upper 收缩为 0，top/bottom 顺序贴合，
     内容超出部分由外部滚动容器滚动。不能用 CSS position:sticky 两端吸附，否则高度不足时两块会重叠裁剪。 */
  :host([sticky]) { height: 100%; }
  :host([sticky]) .nav { height: auto; min-height: 100%; overflow: visible; }
  /* sticky + rail：宽度跟随宿主，避免固定 64px 比滚动区宽 1px 产生横向滚动条 */
  :host([sticky][display-mode="rail"]) .nav { width: 100%; }
  :host([sticky]) .upper { overflow: visible; flex: 1 1 auto; }
  :host([sticky]) .top, :host([sticky]) .bottom { flex: none; }
  /* collapsible：管理后台式可折叠侧栏（顶部独立小按钮 + 宽度滑动动画） */
  :host(:not([collapsible])) .collapse-toggle { display: none; }
  /* 切换按钮是单独的小方块按钮，不占整行；展开靠左、收起居中 */
  .collapse-toggle {
    flex: none; align-self: flex-start; display: inline-flex; align-items: center; justify-content: center;
    width: 30px; height: 30px; margin: 4px 9px; padding: 0; border: 1px solid var(--mfd-border);
    border-radius: 5px; cursor: pointer; user-select: none; color: var(--mfd-text-secondary);
    transition: background-color var(--mfd-ease-fast);
  }
  .collapse-toggle:hover { background: var(--mfd-hover-color); }
  .collapse-toggle:active { background: var(--mfd-press-color); }
  .collapse-toggle svg { width: var(--mfd-nav-icon-size, 18px); height: var(--mfd-nav-icon-size, 18px); }
  :host([collapsible]) .nav {
    width: var(--mfd-nav-expanded-width, 180px);
    transition: width 180ms var(--mfd-ease-out);
  }
  /* 排除 collapsed="false"：Vue 会把布尔 false 写成属性字符串 "false"，
     若只用 [collapsed] 会在展开态误命中折叠样式 */
  :host([collapsible][collapsed]:not([collapsed="false"])) .nav { width: var(--mfd-nav-collapsed-width, 48px); }
  :host([collapsible][collapsed]:not([collapsed="false"])) .collapse-toggle { align-self: center; margin: 4px auto; }
  /* fluid：宽度完全交给外部可调容器（如 mfd-split-pane），导航只管折叠态与切换按钮 */
  :host([collapsible][fluid]) .nav { width: 100%; transition: none; }
`
);
class ac extends v {
  static get observedAttributes() {
    return ["display-mode", "flat", "borderless", "sticky", "collapsible", "collapsed", "fluid"];
  }
  html() {
    return `<style>${x}${t1}</style>
      <nav class="nav" aria-label="主导航">
        <div class="collapse-toggle" part="collapse-toggle" role="button" tabindex="0" title="收起 / 展开导航">${_("menu", 18)}</div>
        <div class="top"><slot name="top"></slot></div>
        <div class="upper"><div class="main"><slot></slot></div></div>
        <div class="bottom"><slot name="bottom"></slot></div>
      </nav>`;
  }
  sync(t) {
    (t === "collapsed" || t === "collapsible" || t === "display-mode") && this._syncChildModes();
  }
  /** 折叠态让子项进入 compact（只显示图标）；展开态恢复宿主 display-mode。纯属性切换、不 re-render，保证宽度动画连续 */
  _syncChildModes() {
    const t = this.getAttribute("display-mode");
    if (!this.has("collapsible")) {
      t && this.querySelectorAll("mfd-nav-item").forEach((i) => i.setAttribute("display-mode", t));
      return;
    }
    const e = this.has("collapsed");
    this.querySelectorAll("mfd-nav-item").forEach((i) => {
      e ? i.setAttribute("display-mode", "compact") : t ? i.setAttribute("display-mode", t) : i.removeAttribute("display-mode");
    });
  }
  _toggleCollapsed() {
    const t = !this.has("collapsed");
    this.toggleAttribute("collapsed", t), this.emit("mfd-collapse", { collapsed: t }), this.emit("update:collapsed", t);
  }
  /** 折叠相关属性全部由 CSS 属性选择器驱动，update 不重建 shadow，避免打断 width 过渡 */
  update() {
  }
  bind() {
    const t = this.$(".collapse-toggle");
    if (t && (t.addEventListener("click", () => this._toggleCollapsed()), t.addEventListener("keydown", (i) => {
      (i.key === "Enter" || i.key === " ") && (i.preventDefault(), this._toggleCollapsed());
    })), this._autoScrollbar?.detach(), this.has("sticky")) return;
    const e = this.$(".upper");
    this._autoScrollbar = Jt(e, e, { vertical: !0, horizontal: !1 });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
m("mfd-navigation", ac);
ac.prototype.connectedCallback = function() {
  v.prototype.connectedCallback.call(this), this._syncChildModes();
};
const e1 = (
  /* css */
  `
  :host { display: block; }
  .item {
    position: relative; display: flex; align-items: center; gap: 12px; height: 40px;
    padding: 0 12px; margin: 1px 0; border-radius: 5px; cursor: pointer; user-select: none;
    color: var(--mfd-text); white-space: nowrap;
    transition: background-color 120ms var(--mfd-ease-fast);
  }
  .item:hover { background: var(--mfd-hover-color); }
  .item:active { background: var(--mfd-press-color); }
  .item.selected { background: var(--mfd-press-color); font-weight: 600; }
  .item.disabled { opacity: .45; pointer-events: none; }
  /* action：动作型导航项（如交流群 / 主题切换），点击后不保留激活态与指示条 */
  :host([action]) .item.selected { background: transparent; font-weight: 400; }
  :host([action]) .item.selected .indicator { opacity: 0; transform: translateY(-50%) scaleY(.2); }
  :host([action][display-mode="rail"]) .item.selected .indicator { opacity: 0; transform: translateY(-50%) scaleY(.2); }
  .indicator {
    position: absolute; left: 0; top: 50%; width: 3px; height: var(--mfd-nav-indicator-len, 16px);
    border-radius: 1.5px; background: var(--mfd-accent); opacity: 0;
    transform: translateY(-50%) scaleY(.2);
    transition: opacity 150ms, transform 400ms var(--mfd-ease-out);
  }
  .item.selected .indicator { opacity: 1; transform: translateY(-50%) scaleY(1); }
  .item[indicator-position="right"] .indicator { left: auto; right: 0; }
  .item[indicator-position="top"] .indicator,
  .item[indicator-position="bottom"] .indicator {
    left: 50%; width: var(--mfd-nav-indicator-len, 16px); height: 3px;
    transform: translateX(-50%) scaleX(.2);
  }
  .item[indicator-position="top"] .indicator { top: 0; }
  .item[indicator-position="bottom"] .indicator { top: auto; bottom: 0; }
  .item[indicator-position="top"].selected .indicator,
  .item[indicator-position="bottom"].selected .indicator { transform: translateX(-50%) scaleX(1); }
  .icon { display: inline-flex; flex: none; color: var(--mfd-text-secondary); }
  .icon svg { width: var(--mfd-nav-icon-size, 18px); height: var(--mfd-nav-icon-size, 18px); }
  :host([display-mode="compact"]) .icon svg { width: var(--mfd-nav-icon-size, 16px); height: var(--mfd-nav-icon-size, 16px); }
  .item.selected .icon { color: var(--mfd-accent); }
  .label { flex: 1; overflow: hidden; text-overflow: ellipsis; }
  .chev { display: inline-flex; color: var(--mfd-text-tertiary); transition: transform 200ms var(--mfd-ease-fast); }
  .chev.open { transform: rotate(90deg); }
  .children { display: none; padding-left: 0; }
  .children.open { display: block; }
  :host([child]) .item { padding-left: 38px; }
  .badge { font-size: 11px; color: #fff; background: var(--mfd-accent); border-radius: 8px; padding: 0 5px; }
  :host([display-mode="compact"]) .label, :host([display-mode="compact"]) .chev,
  :host([display-mode="compact"]) .badge { display: none; }
  :host([display-mode="minimal"]) .label, :host([display-mode="minimal"]) .chev,
  :host([display-mode="minimal"]) .badge { display: none; }
  :host([display-mode="compact"]) .item,
  :host([display-mode="minimal"]) .item { width: 100%; padding: 0; justify-content: center; }
  :host([icon-top]) .item, :host([display-mode="top"]) .item {
    flex-direction: column; gap: 4px; height: auto; min-height: 56px;
    padding: 8px 6px; justify-content: center; text-align: center;
  }
  :host([icon-top]) .label, :host([display-mode="top"]) .label { flex: none; width: 100%; }
  /* rail：图标在上、文字在下（样式必须写在导航项自己的 shadow 里） */
  :host([display-mode="rail"]) .item {
    flex-direction: column; gap: 4px; height: auto; min-height: 54px;
    padding: 7px 2px; justify-content: center; text-align: center;
  }
  :host([display-mode="rail"]) .label {
    flex: none; width: 56px; max-width: 56px; font-size: 11px; line-height: 1.2;
    white-space: normal; text-align: center; overflow: visible; text-overflow: clip;
  }
  :host([display-mode="rail"]) .icon svg { width: 20px; height: 20px; }
  /* rail 指示条同 Fluent：左侧竖向细条（与常规模式一致），而非顶部 */
  :host([display-mode="rail"]) .indicator {
    top: 50%; left: 0; width: 3px; height: var(--mfd-nav-indicator-len, 20px);
    transform: translateY(-50%) scaleY(.2);
  }
  :host([display-mode="rail"]) .item.selected .indicator { transform: translateY(-50%) scaleY(1); }
`
);
class lc extends v {
  static get observedAttributes() {
    return [
      "icon",
      "label",
      "selected",
      "expandable",
      "expanded",
      "disabled",
      "badge",
      "icon-size",
      "indicator-position",
      "indicator-length",
      "action",
      "active",
      "icon-slot"
    ];
  }
  html() {
    const t = this.has("expandable"), e = ["compact", "minimal"].includes(this.getAttribute("display-mode")), i = this.getNum("icon-size", e ? 16 : 18), r = this.getNum("indicator-length", 16), s = this.getAttribute("indicator-position") || "left";
    return `<style>${x}${e1}</style>
      <div class="item ${this.has("selected") ? "selected" : ""} ${this.has("disabled") ? "disabled" : ""}"
        role="button" tabindex="0" indicator-position="${s}"
        style="--mfd-nav-icon-size:${i}px;--mfd-nav-indicator-len:${r}px">
        <span class="indicator"></span>
        ${this.getAttribute("icon") ? `<span class="icon">${_(this.getAttribute("icon"), 18)}</span>` : ""}
        ${this.has("icon-slot") ? '<span class="icon"><slot name="icon"></slot></span>' : ""}
        <span class="label">${f(this.getAttribute("label") || "")}<slot></slot></span>
        ${this.getAttribute("badge") ? `<span class="badge">${f(this.getAttribute("badge"))}</span>` : ""}
        ${t ? `<span class="chev ${this.has("expanded") ? "open" : ""}">${_("chevronRight", 14)}</span>` : ""}
      </div>
      ${t ? `<div class="children ${this.has("expanded") ? "open" : ""}"><slot name="children"></slot></div>` : ""}`;
  }
  bind() {
    this.$(".item")?.addEventListener("click", () => {
      this.has("disabled") || (this.has("expandable") && this.toggleAttribute("expanded", !this.has("expanded")), this.emit("activate", { label: this.getAttribute("label"), selected: !this.has("selected") }));
    });
  }
}
lc.prototype.connectedCallback = function() {
  this.parentElement?.closest("mfd-nav-item") && this.setAttribute("child", "");
  const o = this.closest("mfd-navigation")?.getAttribute("display-mode");
  o && this.setAttribute("display-mode", o), v.prototype.connectedCallback.call(this);
};
m("mfd-nav-item", lc);
class o1 extends v {
  html() {
    return `<style>${x}:host{display:block;height:1px;margin:8px 10px;background:var(--mfd-nav-border)}</style><div></div>`;
  }
}
m("mfd-nav-separator", o1);
class i1 extends v {
  html() {
    return `<style>${x}:host{display:block;padding:8px 12px 4px;font-size:12px;font-weight:600;color:var(--mfd-text-tertiary)}</style><div><slot></slot></div>`;
  }
}
m("mfd-nav-header", i1);
const r1 = (
  /* css */
  `
  :host { display: block; }
  .tabs { position: relative; display: flex; gap: 2px; border-bottom: 1px solid var(--mfd-border); }
  .tab {
    position: relative; height: 36px; padding: 10px 12px; cursor: pointer; user-select: none;
    color: var(--mfd-text-secondary); white-space: nowrap;
    transition: color 120ms var(--mfd-ease-fast), background 120ms;
  }
  .tab:hover { color: var(--mfd-text); background: var(--mfd-hover-color); }
  .tab.active { color: var(--mfd-accent); font-weight: 600; }
  .indicator {
    position: absolute; bottom: -1px; height: 3px; border-radius: 2px 2px 0 0;
    background: var(--mfd-accent); transition: left 200ms var(--mfd-ease-out), width 200ms var(--mfd-ease-out);
  }
  .content { padding-top: 12px; }
  /* no-divider：隐藏标签栏底部横线（保留选中指示条） */
  :host([no-divider]) .tabs { border-bottom-color: transparent; }
`
);
class dc extends v {
  static get observedAttributes() {
    return ["value", "indicator-length", "no-divider"];
  }
  constructor() {
    super(), this.items = [];
  }
  setItems(t) {
    this.items = t || [], this._rendered && this.update();
  }
  get value() {
    return this.getAttribute("value") ?? String(this.items[0]?.value ?? "");
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
  html() {
    const t = this.items, e = String(this.value), i = t.map((r) => {
      const s = String(r.value ?? r.label ?? r);
      return `<div class="tab ${s === e ? "active" : ""}" data-value="${f(s)}">${f(String(r.label ?? r))}</div>`;
    }).join("");
    return `<style>${x}${r1}</style>
      <div class="tabs" role="tablist">${i}<span class="indicator"></span></div>
      <div class="content"><slot></slot></div>`;
  }
  bind() {
    requestAnimationFrame(() => {
      const e = this.$(".tab.active"), i = this.$(".indicator");
      if (!e || !i) return;
      const r = this.getNum("indicator-length", 16);
      i.style.width = `${r}px`, i.style.left = `${e.offsetLeft + (e.offsetWidth - r) / 2}px`;
    }), this._syncItems(), this.$$(".tab").forEach((e) => e.addEventListener("click", () => {
      this.value = e.dataset.value;
      const i = { value: this.value, label: e.textContent };
      this.emit("input", { value: this.value }), this.emit("change", i), this.emit("update:modelValue", { value: this.value });
    }));
  }
  /** 自动按 value 切换 mfd-pivot-item 的 active，调用方不必手动管理子项 */
  _syncItems() {
    const t = String(this.value);
    this.querySelectorAll("mfd-pivot-item").forEach((e) => {
      const i = e.getAttribute("value");
      i != null && i === t ? e.setAttribute("active", "") : e.removeAttribute("active");
    });
  }
}
m("mfd-pivot", dc);
class s1 extends v {
  static get observedAttributes() {
    return ["active", "value"];
  }
  html() {
    return `<style>${x}:host{display:none}:host([active]){display:block}</style><slot></slot>`;
  }
}
m("mfd-pivot-item", s1);
const n1 = (
  /* css */
  `
  :host { display: inline-flex; }
  .root { position: relative; display: inline-flex; padding: 2px; border-radius: var(--mfd-radius-md);
          background: var(--mfd-surface-active); border: 1px solid var(--mfd-border); }
  .thumb { position: absolute; top: 2px; bottom: 2px; border-radius: 4px; background: var(--mfd-surface-strong);
           box-shadow: 0 1px 3px var(--mfd-shadow-color); transition: left 200ms var(--mfd-ease-out), width 200ms var(--mfd-ease-out); }
  .seg { position: relative; height: 26px; min-width: 44px; padding: 0 10px; display: inline-flex;
         align-items: center; justify-content: center; cursor: pointer; user-select: none; font-size: 13px;
         color: var(--mfd-text-secondary); transition: color 200ms; }
  .seg.active { color: var(--mfd-text); font-weight: 600; }
`
);
class cc extends v {
  static get observedAttributes() {
    return ["value"];
  }
  constructor() {
    super(), this.items = [];
  }
  setItems(t) {
    this.items = t || [], this._rendered && this.update();
  }
  get value() {
    return this.getAttribute("value") ?? String(this.items[0]?.value ?? 0);
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
  html() {
    const t = String(this.value), e = this.items.map((i, r) => {
      const s = String(i.value ?? r);
      return `<span class="seg ${s === t ? "active" : ""}" data-value="${f(s)}" data-index="${r}">
        ${i.icon ? _(i.icon, 14) : ""}${f(String(i.label ?? i))}</span>`;
    }).join("");
    return `<style>${x}${n1}</style><div class="root" role="tablist"><span class="thumb"></span>${e}</div>`;
  }
  bind() {
    requestAnimationFrame(() => {
      const e = this.$(".seg.active"), i = this.$(".thumb");
      !e || !i || (i.style.left = `${e.offsetLeft}px`, i.style.width = `${e.offsetWidth}px`);
    }), this.$$(".seg").forEach((e) => e.addEventListener("click", () => {
      this.value = e.dataset.value, this.emit("change", { value: this.value, index: Number(e.dataset.index) });
    }));
  }
}
m("mfd-segmented", cc);
const a1 = (
  /* css */
  `
  :host { display: inline-flex; }
  .menu {
    position: fixed; z-index: var(--mfd-z-popover); min-width: 180px; padding: 4px 0; margin: 0;
    list-style: none; background: var(--mfd-menu-bg); border: 1px solid var(--mfd-border);
    border-radius: 9px; box-shadow: var(--mfd-shadow-flyout);
    animation: mfd-menu-in 150ms var(--mfd-ease-fast); transform-origin: top;
  }
  @keyframes mfd-menu-in { from { opacity: 0; transform: scale(.96) translateY(-4px); } }
  .menu[hidden] { display: none; }
  .item {
    display: flex; align-items: center; gap: 10px; height: 32px; margin: 2px 6px; padding: 0 10px;
    border-radius: var(--mfd-radius-sm); cursor: pointer; user-select: none; white-space: nowrap;
  }
  .item:hover { background: var(--mfd-hover-color); }
  .item.disabled { opacity: .45; pointer-events: none; }
  .item .ico { display: inline-flex; width: 16px; color: var(--mfd-text-secondary); }
  .item .text { flex: 1; }
  .item .shortcut { color: var(--mfd-text-tertiary); font-size: 12px; }
  .item .check { color: var(--mfd-accent); display: inline-flex; }
  .divider { height: 1px; margin: 4px 10px; background: var(--mfd-border); }
`
);
class l1 extends v {
  static get observedAttributes() {
    return ["open", "placement"];
  }
  constructor() {
    super(), this.items = [];
  }
  setItems(t) {
    this.items = t || [], this._rendered && this.update();
  }
  html() {
    const t = this.items.map((e) => e.divider ? '<li class="divider"></li>' : `<li class="item ${e.disabled ? "disabled" : ""}" data-index="${this.items.indexOf(e)}" role="menuitem">
        <span class="ico">${e.icon ? _(e.icon, 15) : ""}</span>
        <span class="text">${f(String(e.label ?? ""))}</span>
        ${e.shortcut ? `<span class="shortcut">${f(e.shortcut)}</span>` : ""}
        ${e.checked ? `<span class="check">${_("check", 14)}</span>` : ""}
      </li>`).join("");
    return `<style>${x}${a1}</style>
      <span class="trigger" part="trigger"><slot name="trigger"><slot></slot></slot></span>
      <ul class="menu" role="menu" ${this.has("open") ? "" : "hidden"}>${t}<slot name="footer"></slot></ul>`;
  }
  bind() {
    this._detachFollow?.(), this._detachFollow = null;
    const t = this.$(".menu"), e = this.$(".trigger");
    if (e.addEventListener("click", () => this.toggleAttribute("open", !this.has("open"))), e.addEventListener("keydown", (i) => {
      i.key === "ArrowDown" && (i.preventDefault(), this.setAttribute("open", ""));
    }), this.has("open")) {
      const i = () => {
        t.hidden || We(e, t, { placement: this.getAttribute("placement") || "bottom-start" });
      };
      requestAnimationFrame(i), this._detachFollow?.(), this._detachFollow = ls(i), this._outside = qe(this, () => this.removeAttribute("open"), { ignore: [t] });
    }
    this.$$(".item").forEach((i) => i.addEventListener("click", () => {
      const r = this.items[Number(i.dataset.index)];
      !r || r.disabled || (this.emit("select", { item: r, index: Number(i.dataset.index) }), this.removeAttribute("open"));
    })), this._keyHandler = (i) => {
      i.key === "Escape" && this.removeAttribute("open");
    }, document.addEventListener("keydown", this._keyHandler);
  }
  disconnectedCallback() {
    super.disconnectedCallback?.(), this._keyHandler && document.removeEventListener("keydown", this._keyHandler), typeof this._outside == "function" && this._outside(), this._detachFollow?.(), this._detachFollow = null;
  }
}
m("mfd-menu", l1);
class d1 extends v {
  static get observedAttributes() {
    return ["icon", "checked", "disabled"];
  }
  html() {
    return `<style>${x}
      :host { display: flex; align-items: center; gap: 10px; height: 32px; margin: 2px 6px; padding: 0 10px;
              border-radius: var(--mfd-radius-sm); cursor: pointer; }
      :host(:hover) { background: var(--mfd-hover-color); }
      :host([disabled]) { opacity: .45; pointer-events: none; }
    </style>${this.getAttribute("icon") ? _(this.getAttribute("icon"), 15) : ""}<span><slot></slot></span>
    ${this.has("checked") ? `<span>${_("check", 14)}</span>` : ""}`;
  }
}
m("mfd-menu-item", d1);
class c1 extends v {
  html() {
    return `<style>${x}
      :host { display: block; }
      .bar { display: flex; align-items: center; gap: 4px; padding: 4px; border-radius: var(--mfd-radius);
             background: var(--mfd-surface); border: 1px solid var(--mfd-border); }
      ::slotted(mfd-separator) { width: 1px; height: 20px; background: var(--mfd-border); margin: 0 4px; }
    </style><div class="bar" role="toolbar"><slot></slot></div>`;
  }
}
m("mfd-command-bar", c1);
class h1 extends v {
  html() {
    return `<style>${x}:host{display:inline-block;width:1px;height:20px;background:var(--mfd-border);vertical-align:middle;margin:0 4px}</style><span></span>`;
  }
}
m("mfd-separator", h1);
const cs = (
  /* css */
  `
  .arrow { position: absolute; width: 12px; height: 12px; box-sizing: border-box;
           background: var(--mfd-flyout-bg); transform: rotate(45deg); }
  .arrow[data-side="bottom"] { border-top: 1px solid var(--mfd-border); border-left: 1px solid var(--mfd-border); }
  .arrow[data-side="top"] { border-bottom: 1px solid var(--mfd-border); border-right: 1px solid var(--mfd-border); }
  .arrow[data-side="right"] { border-bottom: 1px solid var(--mfd-border); border-left: 1px solid var(--mfd-border); }
  .arrow[data-side="left"] { border-top: 1px solid var(--mfd-border); border-right: 1px solid var(--mfd-border); }
`
), u1 = (
  /* css */
  `
  :host { display: inline-flex; position: relative; }
  .tip {
    position: fixed; z-index: var(--mfd-z-toast); max-width: 320px; padding: 5px 9px;
    background: var(--mfd-flyout-bg); color: var(--mfd-text); border: 1px solid var(--mfd-border);
    border-radius: var(--mfd-radius-sm); box-shadow: var(--mfd-shadow-flyout);
    font-size: 12px; line-height: 1.5; pointer-events: none;
    animation: mfd-tip-in 150ms var(--mfd-ease-fast);
  }
  .tip[hidden] { display: none; }
  @keyframes mfd-tip-in { from { opacity: 0; transform: translateY(3px) scale(.97); } }
`
);
class p1 extends v {
  static get observedAttributes() {
    return ["content", "placement", "disabled"];
  }
  html() {
    return `<style>${x}${u1}${cs}</style>
      <span class="anchor" part="anchor"><slot></slot></span>
      <span class="tip" role="tooltip" hidden>${f(this.getAttribute("content") || "")}<slot name="content"></slot><span class="arrow"></span></span>`;
  }
  bind() {
    const t = this.$(".anchor"), e = this.$(".tip"), i = e.querySelector(".arrow"), r = () => {
      We(t, e, { placement: this.getAttribute("placement") || "top", gap: 10 }), ds(t, e, i);
    }, s = () => {
      this.has("disabled") || (e.hidden = !1, r());
    }, n = () => {
      e.hidden = !0;
    };
    this._position = r, t.addEventListener("pointerenter", s), t.addEventListener("pointerleave", n), t.addEventListener("focusin", s), t.addEventListener("focusout", n), this._reposition = () => {
      e.hidden || r();
    }, window.addEventListener("scroll", this._reposition, !0), window.addEventListener("resize", this._reposition);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition));
  }
}
m("mfd-tooltip", p1);
const f1 = (
  /* css */
  `
  :host { display: inline-flex; }
  .pop {
    position: fixed; z-index: var(--mfd-z-popover); min-width: 120px; padding: 10px;
    background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
    border-radius: 8px; box-shadow: 0 8px 35px var(--mfd-shadow-color);
    animation: mfd-popover-in 167ms cubic-bezier(0.1, 0.9, 0.2, 1);
  }
  .pop[hidden] { display: none; }
  @keyframes mfd-popover-in { from { opacity: 0; transform: translateY(-8px); } }
`
);
class g1 extends v {
  static get observedAttributes() {
    return ["open", "placement", "trigger", "arrow"];
  }
  html() {
    const t = this.has("arrow");
    return `<style>${x}${f1}${t ? cs : ""}</style>
      <span class="anchor" part="anchor"><slot name="trigger"></slot></span>
      <div class="pop" part="pop" ${this.has("open") ? "" : "hidden"}><slot name="content"></slot><slot></slot>${t ? '<span class="arrow"></span>' : ""}</div>`;
  }
  bind() {
    typeof this._outside == "function" && (this._outside(), this._outside = null), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition), this._reposition = null);
    const t = this.$(".anchor"), e = this.$(".pop"), i = e.querySelector(".arrow");
    this.getAttribute("trigger") !== "manual" && t.addEventListener("click", () => this.setOpen(!this.open));
    const r = () => {
      We(t, e, { placement: this.getAttribute("placement") || "bottom-start", gap: 10 }), i && ds(t, e, i);
    };
    this.open && (requestAnimationFrame(r), this._reposition = () => r(), window.addEventListener("scroll", this._reposition, !0), window.addEventListener("resize", this._reposition), this._outside = qe(this, () => this.close(), { ignore: [e] }));
  }
  get open() {
    return this.has("open");
  }
  set open(t) {
    this.setOpen(t);
  }
  setOpen(t) {
    t ? this.setAttribute("open", "") : this.removeAttribute("open"), this.emit("change", { value: !!t }), this.emit("update:modelValue", { value: !!t });
  }
  close() {
    this.setOpen(!1);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), typeof this._outside == "function" && (this._outside(), this._outside = null), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition));
  }
}
m("mfd-popover", g1);
const m1 = (
  /* css */
  `
  :host { display: inline-flex; }
  .pop {
    position: fixed; z-index: var(--mfd-z-popover); width: 300px; padding: 20px 15px 15px;
    background: var(--mfd-flyout-bg); border: 1px solid rgba(0,0,0,0.06);
    border-radius: 8px; box-shadow: 0 8px 35px var(--mfd-shadow-color);
  }
  .pop[hidden] { display: none; }
  .title { font-size: 14px; font-weight: 600; margin: 0 0 8px 6px; }
  .body { font-size: 13px; line-height: 1.6; }
  .pop[data-animate="dropDown"] { animation: mfd-fly-down 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .pop[data-animate="pullUp"] { animation: mfd-fly-up 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .pop[data-animate="slideLeft"] { animation: mfd-fly-left 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .pop[data-animate="slideRight"] { animation: mfd-fly-right 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .pop[data-animate="fadeIn"] { animation: mfd-fly-fade 187ms cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  @keyframes mfd-fly-down { from { opacity: 0; transform: translateY(-8px); } }
  @keyframes mfd-fly-up { from { opacity: 0; transform: translateY(8px); } }
  @keyframes mfd-fly-left { from { opacity: 0; transform: translateX(8px); } }
  @keyframes mfd-fly-right { from { opacity: 0; transform: translateX(-8px); } }
  @keyframes mfd-fly-fade { from { opacity: 0; } }
  .close { position: absolute; top: 8px; right: 8px; width: 32px; height: 32px;
           display: inline-flex; align-items: center; justify-content: center;
           color: var(--mfd-text-secondary); cursor: pointer; border-radius: 4px; }
  .close:hover { background: var(--mfd-hover-color); }
`
);
class b1 extends v {
  static get observedAttributes() {
    return ["open", "title", "animate", "placement", "closable", "arrow"];
  }
  html() {
    const t = this.has("arrow"), e = !this.has("closable") || this.getAttribute("closable") !== "false";
    return `<style>${x}${m1}${t ? cs : ""}</style>
      <span class="anchor" part="anchor"><slot name="trigger"></slot></span>
      <div class="pop" part="pop" data-animate="${this.getAttribute("animate") || "dropDown"}" ${this.has("open") ? "" : "hidden"}>
        ${this.getAttribute("title") ? `<div class="title">${f(this.getAttribute("title"))}</div>` : ""}
        ${e ? `<span class="close" data-close>${_("close", 12)}</span>` : ""}
        <div class="body"><slot name="content"></slot><slot></slot></div>
        ${t ? '<span class="arrow"></span>' : ""}
      </div>`;
  }
  bind() {
    typeof this._outside == "function" && (this._outside(), this._outside = null), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition), this._reposition = null);
    const t = this.$(".anchor"), e = this.$(".pop"), i = e.querySelector(".arrow");
    t.addEventListener("click", () => this.setOpen(!this.open)), this.$("[data-close]")?.addEventListener("click", (s) => {
      s.stopPropagation(), this.close();
    });
    const r = () => {
      We(t, e, { placement: this.getAttribute("placement") || "bottom-start", gap: 12 }), i && ds(t, e, i);
    };
    this.open && (requestAnimationFrame(r), this._reposition = () => r(), window.addEventListener("scroll", this._reposition, !0), window.addEventListener("resize", this._reposition), this._outside = qe(this, () => this.close(), { ignore: [e] }));
  }
  get open() {
    return this.has("open");
  }
  set open(t) {
    this.setOpen(t);
  }
  setOpen(t) {
    t ? this.setAttribute("open", "") : this.removeAttribute("open"), this.emit("change", { value: !!t }), this.emit("update:modelValue", { value: !!t });
  }
  close() {
    this.setOpen(!1), this.emit("close", {});
  }
  disconnectedCallback() {
    super.disconnectedCallback(), typeof this._outside == "function" && (this._outside(), this._outside = null), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition));
  }
}
m("mfd-flyout", b1);
const v1 = (
  /* css */
  `
  :host { display: block; position: fixed; z-index: var(--mfd-z-toast); width: 420px; max-width: calc(100vw - 48px); }
  :host([managed]) { position: static; z-index: auto; width: 420px; margin-bottom: 16px; }
  :host([managed][position^="bottom"]) { margin-top: 16px; margin-bottom: 0; }
  /* block：作为页面内的通栏提示条，而不是浮在视口角落的 toast */
  :host([block]) { position: static; z-index: auto; width: 100%; margin: 0 0 12px; }
  .bar {
    display: flex; align-items: flex-start; gap: 10px; padding: 12px 14px; margin: 0;
    pointer-events: auto;
    border-radius: var(--mfd-radius-md); box-shadow: var(--mfd-shadow-flyout);
    background: var(--mfd-info-bg); border: 1px solid var(--mfd-border);
    animation: mfd-info-in 200ms var(--mfd-ease-fast);
  }
  :host([type="success"]) .bar { background: var(--mfd-success-bg); }
  :host([type="warning"]) .bar { background: var(--mfd-warning-bg); }
  :host([type="error"]) .bar { background: var(--mfd-error-bg); }
  :host([closing]) .bar { animation: mfd-info-out 200ms var(--mfd-ease-fast) forwards; }
  @keyframes mfd-info-in { from { transform: translateX(24px); } }
  @keyframes mfd-info-out { to { opacity: 0; transform: translateX(24px); } }
  .ico { flex: none; display: inline-flex; margin-top: 1px; }
  :host([type="success"]) .ico { color: var(--mfd-success-fg); }
  :host([type="warning"]) .ico { color: var(--mfd-warning-fg); }
  :host([type="error"]) .ico { color: var(--mfd-error-fg); }
  .content { flex: 1; min-width: 0; }
  .action { display: flex; align-items: center; flex: none; margin-right: 6px; }
  .title { font-weight: 600; font-size: 14px; }
  .desc { font-size: 13px; color: var(--mfd-text-secondary); margin-top: 2px; }
  .close { cursor: pointer; opacity: .6; display: inline-flex; }
  .close:hover { opacity: 1; }
`
), hc = { info: "info", success: "checkCircle", warning: "warning", error: "error" };
class Li extends v {
  static get observedAttributes() {
    return ["type", "title", "content", "position"];
  }
  html() {
    const t = this.getAttribute("type") || "info";
    return `<style>${x}${v1}</style>
      <div class="bar" role="alert">
        <span class="ico">${_(hc[t] || "info", 18)}</span>
        <div class="content">
          <div class="title">${f(this.getAttribute("title") || "")}</div>
          ${this.getAttribute("content") ? `<div class="desc">${f(this.getAttribute("content"))}</div>` : "<slot></slot>"}
        </div>
        <slot name="action"></slot>
        <span class="close" data-close>${_("close", 15)}</span>
      </div>`;
  }
  bind() {
    this.$("[data-close]").addEventListener("click", () => this.close());
  }
  close() {
    this.setAttribute("closing", ""), setTimeout(() => {
      this.remove(), this.emit("close", {});
    }, 200);
  }
}
m("mfd-info-bar", Li);
Li.show = function(o = {}) {
  const t = o.position || "top-right", e = t.startsWith("bottom");
  let i = document.getElementById("mfd-infobar-host");
  i || (i = document.createElement("div"), i.id = "mfd-infobar-host", document.body.appendChild(i)), Object.assign(i.style, {
    position: "fixed",
    zIndex: "3000",
    left: "0",
    right: "0",
    top: e ? "auto" : "24px",
    bottom: e ? "24px" : "auto",
    display: "flex",
    flexDirection: e ? "column-reverse" : "column",
    alignItems: t.endsWith("left") ? "flex-start" : t.endsWith("center") ? "center" : "flex-end",
    padding: "0 24px",
    boxSizing: "border-box",
    pointerEvents: "none"
  });
  const r = document.createElement("mfd-info-bar");
  return r.setAttribute("managed", ""), Object.entries(o).forEach(([s, n]) => {
    n != null && s !== "duration" && r.setAttribute(s, String(n));
  }), i.appendChild(r), o.duration !== 0 && setTimeout(() => r.close?.(), o.duration || 4e3), r;
};
["info", "success", "warning", "error"].forEach((o) => {
  Li[o] = (t, e, i = {}) => Li.show({ type: o, title: t, content: e, ...i });
});
const x1 = (
  /* css */
  `
  :host { display: block; }
  .msg {
    display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; margin-bottom: 10px;
    border-radius: var(--mfd-radius-md); background: var(--mfd-flyout-bg);
    border: 1px solid var(--mfd-border); box-shadow: var(--mfd-shadow-flyout); font-size: 14px;
    animation: mfd-msg-in 200ms var(--mfd-ease-fast);
  }
  :host([closing]) .msg { animation: mfd-msg-out 200ms var(--mfd-ease-fast) forwards; }
  @keyframes mfd-msg-in { from { opacity: 0; transform: translateY(-12px) scale(.96); } }
  @keyframes mfd-msg-out { to { opacity: 0; transform: translateY(-12px) scale(.96); } }
  .ico { display: inline-flex; color: var(--mfd-accent); }
  :host([type="success"]) .ico { color: var(--mfd-success-fg); }
  :host([type="warning"]) .ico { color: var(--mfd-warning-fg); }
  :host([type="error"]) .ico { color: var(--mfd-error-fg); }
`
);
class y1 extends v {
  static get observedAttributes() {
    return ["type", "content"];
  }
  html() {
    const t = this.getAttribute("type") || "info";
    return `<style>${x}${x1}</style>
      <div class="msg" role="status"><span class="ico">${_(hc[t] || "info", 17)}</span>
      <span>${f(this.getAttribute("content") || "")}</span></div>`;
  }
  close() {
    this.setAttribute("closing", ""), setTimeout(() => this.remove(), 200);
  }
}
m("mfd-message", y1);
function $1() {
  let o = document.getElementById("mfd-message-host");
  return o || (o = document.createElement("div"), o.id = "mfd-message-host", Object.assign(o.style, {
    position: "fixed",
    top: "24px",
    left: "0",
    right: "0",
    zIndex: "3000",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    pointerEvents: "none"
  }), document.body.appendChild(o)), o;
}
const yi = {
  show(o, t = "info", e = 2600) {
    const i = document.createElement("mfd-message");
    return i.setAttribute("type", t), i.setAttribute("content", o), $1().appendChild(i), setTimeout(() => i.close(), e), i;
  },
  info: (o, t) => yi.show(o, "info", t),
  success: (o, t) => yi.show(o, "success", t),
  warning: (o, t) => yi.show(o, "warning", t),
  error: (o, t) => yi.show(o, "error", t)
}, k1 = (
  /* css */
  `
  :host { display: block; }
  /* contained：把对话框约束在最近的定位容器内（窗口、面板），而不是整页 */
  :host([contained]) { position: absolute; inset: 0; z-index: 20; pointer-events: none; }
  :host([contained][open]) { pointer-events: auto; }
  .overlay {
    position: fixed; inset: 0; z-index: var(--mfd-z-dialog); display: none;
    align-items: center; justify-content: center; padding: 24px;
    background: var(--mfd-overlay); backdrop-filter: blur(6px);
    animation: mfd-mask-in 200ms ease-in;
  }
  :host([contained]) .overlay { position: absolute; z-index: 1; padding: 16px; }
  :host([open]) .overlay { display: flex; }
  @keyframes mfd-mask-in { from { opacity: 0; } }
  .dialog {
    width: min(var(--mfd-dialog-width, 420px), 100%); max-height: 90vh; overflow: auto;
    border-radius: 10px; background: var(--mfd-dialog-bg); border: 1px solid var(--mfd-border);
    box-shadow: var(--mfd-shadow-dialog); animation: mfd-dialog-in 200ms var(--mfd-ease-fast);
  }
  :host([contained]) .dialog { max-height: 100%; }
  @keyframes mfd-dialog-in { from { opacity: 0; transform: translateY(12px) scale(.97); } }
  .head { display: flex; align-items: center; padding: 18px 20px 6px; font-size: 20px; font-weight: 600; }
  .head .title { flex: 1; }
  .close { cursor: pointer; color: var(--mfd-text-secondary); display: inline-flex; }
  .body { padding: 8px 20px 18px; font-size: 14px; line-height: 1.6; }
  .foot { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 16px;
          background: var(--mfd-dialog-button-bg); border-top: 1px solid var(--mfd-border);
          border-radius: 0 0 10px 10px; }
  .foot:empty { display: none; }
`
);
class w1 extends v {
  static get observedAttributes() {
    return ["open", "title", "width", "mask-closable", "show-close"];
  }
  html() {
    const t = this.getAttribute("width");
    return t && this.style.setProperty("--mfd-dialog-width", t), `<style>${x}${k1}</style>
      <div class="overlay" part="overlay">
        <div class="dialog" role="dialog" aria-modal="true">
          ${this.getAttribute("title") || this.getAttribute("show-close") !== "false" ? `
          <div class="head"><span class="title">${f(this.getAttribute("title") || "")}</span>
            <span class="close" data-close>${_("close", 17)}</span></div>` : ""}
          <div class="body"><slot></slot></div>
          <div class="foot"><slot name="footer"></slot></div>
        </div>
      </div>`;
  }
  bind() {
    this.$(".overlay")?.addEventListener("click", (e) => {
      e.target === this.$(".overlay") && this.getAttribute("mask-closable") !== "false" && this.close();
    }), this.$("[data-close]")?.addEventListener("click", () => this.close()), this._keyHandler = (e) => {
      e.key === "Escape" && this.has("open") && this.close();
    }, document.addEventListener("keydown", this._keyHandler);
    const t = this.$(".dialog");
    t && (this._autoScrollbar?.detach(), this._autoScrollbar = Jt(t, this.$(".overlay"), { vertical: !0, horizontal: !1 }));
  }
  get open() {
    return this.has("open");
  }
  set open(t) {
    t ? this.setAttribute("open", "") : this.removeAttribute("open");
  }
  show() {
    this.open = !0, this.emit("open", {});
  }
  hide() {
    this.open = !1, this.emit("close", {});
  }
  close() {
    this.hide();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._keyHandler && document.removeEventListener("keydown", this._keyHandler), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
m("mfd-dialog", w1);
const S1 = {
  _create(o) {
    return new Promise((t) => {
      const e = document.createElement("mfd-dialog");
      e.setAttribute("title", o.title || "提示"), e.setAttribute("width", o.width || "380px"), e.setAttribute("show-close", "");
      const i = document.createElement("div");
      i.textContent = o.message || "", i.style.cssText = "min-height:48px;", e.appendChild(i);
      const r = document.createElement("div");
      r.setAttribute("slot", "footer"), r.style.cssText = "display:flex;gap:8px;";
      const s = (d, c, l) => {
        const h = document.createElement("mfd-button");
        return h.setAttribute("variant", c ? "primary" : "default"), h.textContent = d, h.addEventListener("click", () => {
          e.close(), e.remove(), t(l);
        }), h;
      }, n = s(o.cancelText || "取消", !1, !1), a = s(o.confirmText || "确定", !0, !0);
      o.showCancel !== !1 && r.appendChild(n), r.appendChild(a), e.appendChild(r), document.body.appendChild(e), requestAnimationFrame(() => e.setAttribute("open", ""));
    });
  },
  alert(o, t = "提示", e = {}) {
    return this._create({ message: o, title: t, showCancel: !1, confirmText: e.confirmText || "知道了", ...e });
  },
  confirm(o, t = "确认", e = {}) {
    return this._create({ message: o, title: t, ...e });
  }
}, _1 = (
  /* css */
  `
  :host { display: block; }
  .overlay { position: fixed; inset: 0; z-index: var(--mfd-z-dialog); background: var(--mfd-overlay);
             display: none; animation: mfd-mask-in 200ms ease-in; }
  :host([open]:not([open="false"])) .overlay { display: block; }
  .drawer {
    position: fixed; z-index: calc(var(--mfd-z-dialog) + 1); background: var(--mfd-flyout-bg);
    box-shadow: 0 8px 10px -5px rgba(0,0,0,.2), 0 16px 24px 2px rgba(0,0,0,.14), 0 6px 30px 5px rgba(0,0,0,.12);
    display: flex; flex-direction: column; overflow: hidden;
    transition: transform 300ms ease;
  }
  :host([data-dir="left"]) .drawer {
    top: 0; bottom: 0; left: 0; width: min(var(--mfd-drawer-size, 30%), 90vw);
    border-right: 1px solid var(--mfd-border); transform: translateX(-100%);
  }
  :host([data-dir="top"]) .drawer {
    top: 0; left: 0; right: 0; height: min(var(--mfd-drawer-size, 30%), 90vh);
    border-bottom: 1px solid var(--mfd-border); transform: translateY(-100%);
  }
  :host([data-dir="bottom"]) .drawer {
    bottom: 0; left: 0; right: 0; height: min(var(--mfd-drawer-size, 30%), 90vh);
    border-top: 1px solid var(--mfd-border); transform: translateY(100%);
  }
  :host([data-dir="right"]) .drawer {
    top: 0; bottom: 0; right: 0; width: min(var(--mfd-drawer-size, 30%), 90vw);
    border-left: 1px solid var(--mfd-border); transform: translateX(100%);
  }
  :host([open]:not([open="false"])) .drawer { transform: none; }
  :host([modal="false"]) .overlay { display: none !important; }
  .head { display: flex; align-items: center; gap: 12px; padding: 20px 20px 0; color: var(--mfd-text-secondary); }
  .head .title { flex: 1; font-size: 16px; font-weight: 600; }
  .body { flex: 1; overflow: auto; padding: 16px 20px; }
  .foot { padding: 12px 20px 20px; border-top: 1px solid var(--mfd-border); }
  .foot:empty { display: none; }
  .close { display: inline-flex; cursor: pointer; color: var(--mfd-text-secondary); }
  .close:hover { color: var(--mfd-text); }
`
);
class A1 extends v {
  static get observedAttributes() {
    return [
      "open",
      "title",
      "placement",
      "direction",
      "size",
      "with-header",
      "modal",
      "close-on-click-modal",
      "close-on-press-escape",
      "show-close",
      "custom-class"
    ];
  }
  get open() {
    return this.has("open");
  }
  set open(t) {
    t ? this.setAttribute("open", "") : this.removeAttribute("open");
  }
  get value() {
    return this.open;
  }
  set value(t) {
    this.open = !!t;
  }
  html() {
    const e = {
      rtl: "right",
      ltr: "left",
      ttb: "bottom",
      btt: "top",
      left: "left",
      right: "right",
      top: "top",
      bottom: "bottom"
    }[this.getAttribute("direction")] || this.getAttribute("placement") || "right";
    this.setAttribute("data-dir", e);
    const i = this.getAttribute("size");
    i && this.style.setProperty("--mfd-drawer-size", i);
    const r = this.getAttribute("with-header") !== "false", s = this.getAttribute("show-close") !== "false", n = this.getAttribute("custom-class") || "";
    return `<style>${x}${_1}</style>
      <div class="overlay" data-mask></div>
      <aside class="drawer ${n}" role="dialog" aria-modal="true">
        ${r ? `<div class="head"><span class="title"><slot name="title">${f(this.getAttribute("title") || "")}</slot></span>
          ${s ? '<span class="close" data-close aria-label="关闭">' + _("close", 16) + "</span>" : ""}</div>` : ""}
        <div class="body"><slot></slot></div>
        <div class="foot"><slot name="footer"></slot></div>
      </aside>`;
  }
  sync(t) {
    t === "open" && (this.emit(this.open ? "open" : "close", {}), this.emit("input", { value: this.open }), this.emit("update:modelValue", { value: this.open }));
  }
  close() {
    const t = () => {
      this.open = !1;
    };
    typeof this.beforeClose == "function" ? this.beforeClose(t) : t();
  }
  bind() {
    this.$("[data-mask]")?.addEventListener("click", () => {
      this.getAttribute("close-on-click-modal") !== "false" && this.close();
    }), this.$("[data-close]")?.addEventListener("click", () => this.close()), this._keyHandler = (e) => {
      e.key === "Escape" && this.open && this.getAttribute("close-on-press-escape") !== "false" && this.close();
    }, document.addEventListener("keydown", this._keyHandler);
    const t = this.$(".body");
    t && (this._autoScrollbar?.detach(), this._autoScrollbar = Jt(t, this.$(".drawer"), { vertical: !0, horizontal: !1 }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._keyHandler && document.removeEventListener("keydown", this._keyHandler), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
m("mfd-drawer", A1);
const C1 = (
  /* css */
  `
  :host { display: inline-flex; position: relative; }
  .tip {
    position: fixed; z-index: var(--mfd-z-popover); width: 260px; padding: 20px 14px 14px 20px;
    background: var(--mfd-flyout-bg); border: 1px solid rgba(0,0,0,0.06);
    border-radius: 8px; box-shadow: 0 8px 35px var(--mfd-shadow-color); display: none;
  }
  .tip.show { display: block; animation: mfd-teach-in 167ms cubic-bezier(0.1, 0.9, 0.2, 1); }
  @keyframes mfd-teach-in { from { opacity: 0; } }
  .title { font-size: 14px; font-weight: 600; margin-bottom: 4px; }
  .content { font-size: 14px; color: var(--mfd-text); line-height: 1.5; }
  .close { position: absolute; top: 6px; right: 6px; width: 32px; height: 32px;
           display: inline-flex; align-items: center; justify-content: center;
           color: var(--mfd-text-secondary); cursor: pointer; border-radius: 4px; }
  .close:hover { background: var(--mfd-hover-color); }
`
);
class z1 extends v {
  static get observedAttributes() {
    return ["title", "content", "placement", "visible", "closable"];
  }
  html() {
    const t = !this.has("closable") || this.getAttribute("closable") !== "false";
    return `<style>${x}${C1}${cs}</style>
      <span class="anchor" part="anchor"><slot></slot></span>
      <div class="tip ${this.has("visible") ? "show" : ""}" role="note">
        ${t ? `<span class="close" data-close>${_("close", 12)}</span>` : ""}
        <div class="title">${f(this.getAttribute("title") || "")}</div>
        <div class="content">${f(this.getAttribute("content") || "")}<slot name="content"></slot></div>
        <span class="arrow"></span>
      </div>`;
  }
  get visible() {
    return this.has("visible");
  }
  set visible(t) {
    t ? this.setAttribute("visible", "") : this.removeAttribute("visible");
  }
  bind() {
    this._outside && (this._outside(), this._outside = null), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition), this._reposition = null);
    const t = this.$(".anchor"), e = this.$(".tip"), i = e.querySelector(".arrow"), r = () => {
      We(t, e, { placement: this.getAttribute("placement") || "top", gap: 14 }), ds(t, e, i, { size: 14, edge: 16 });
    };
    t.addEventListener("click", () => {
      this.has("visible") ? this.close() : this.show();
    }), this.$("[data-close]")?.addEventListener("click", (n) => {
      n.stopPropagation(), this.close();
    });
    const s = () => {
      e.classList.contains("show") !== this.has("visible") && e.classList.toggle("show", this.has("visible")), this.has("visible") ? (requestAnimationFrame(r), this._reposition || (this._reposition = () => r(), window.addEventListener("scroll", this._reposition, !0), window.addEventListener("resize", this._reposition)), this._outside || (this._outside = qe(this, () => this.close(), { ignore: [e] }))) : (this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition), this._reposition = null), this._outside && (this._outside(), this._outside = null));
    };
    this._syncTip = s, s();
  }
  sync() {
  }
  close() {
    this.removeAttribute("visible"), this.emit("close", {}), this.emit("update:modelValue", { value: !1 });
  }
  show() {
    this.setAttribute("visible", ""), this.emit("open", {}), this.emit("update:modelValue", { value: !0 });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._outside && (this._outside(), this._outside = null), this._reposition && (window.removeEventListener("scroll", this._reposition, !0), window.removeEventListener("resize", this._reposition), this._reposition = null);
  }
}
m("mfd-teaching-tip", z1);
class B1 extends v {
  static get observedAttributes() {
    return ["state", "text", "content"];
  }
  html() {
    const t = this.getAttribute("state") || "loading", e = t === "success" ? _("checkCircle", 18) : t === "error" ? _("error", 18) : '<span class="spin"></span>';
    return `<style>${x}
      :host { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px;
              background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
              border-radius: var(--mfd-radius-md); box-shadow: var(--mfd-shadow-flyout); font-size: 14px; }
      :host([state="success"]) { color: var(--mfd-success-fg); }
      :host([state="error"]) { color: var(--mfd-error-fg); }
      .spin { width: 16px; height: 16px; border: 2px solid var(--mfd-surface-active); border-top-color: var(--mfd-accent);
              border-radius: 50%; display: inline-block; animation: mfd-state-spin .8s linear infinite; }
      @keyframes mfd-state-spin { to { transform: rotate(360deg); } }
    </style>${e}<span>${f(this.getAttribute("text") || this.textContent || "")}</span><slot></slot>`;
  }
}
m("mfd-state-tooltip", B1);
const E1 = ["日", "一", "二", "三", "四", "五", "六"], Lr = (o) => String(o).padStart(2, "0"), N1 = (o) => `${o.getFullYear()}-${Lr(o.getMonth() + 1)}-${Lr(o.getDate())}`, Pa = (o, t) => o && t && o.getFullYear() === t.getFullYear() && o.getMonth() === t.getMonth() && o.getDate() === t.getDate();
function nr(o) {
  if (!o) return null;
  const [t, e, i] = String(o).split("-").map(Number);
  return !t || !e || !i ? null : new Date(t, e - 1, i);
}
const M1 = (
  /* css */
  `
  :host { display: inline-block; }
  .cal { width: 280px; padding: 12px; background: var(--mfd-flyout-bg);
         border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius-lg);
         box-shadow: var(--mfd-shadow-flyout); }
  .head { display: flex; align-items: center; margin-bottom: 10px; }
  .head .title { flex: 1; font-weight: 600; font-size: 14px; }
  .nav { width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center;
         border-radius: var(--mfd-radius-sm); cursor: pointer; color: var(--mfd-text-secondary); }
  .nav:hover { background: var(--mfd-hover-color); }
  .grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
  .wd { text-align: center; font-size: 12px; color: var(--mfd-text-tertiary); padding: 4px 0; }
  .day { position: relative; height: 34px; display: flex; align-items: center; justify-content: center;
         border-radius: var(--mfd-radius-sm); cursor: pointer; font-size: 13px; }
  .day:hover { background: var(--mfd-hover-color); }
  .day.other { color: var(--mfd-text-tertiary); }
  .day.today::after { content: ''; position: absolute; bottom: 3px; width: 4px; height: 4px; border-radius: 50%; background: var(--mfd-accent); }
  .day.selected { background: var(--mfd-accent); color: #fff; font-weight: 600; }
  .day.selected.today::after { background: #fff; }
`
);
class I1 extends v {
  static get observedAttributes() {
    return ["value", "month"];
  }
  html() {
    const t = nr(this.getAttribute("value")), e = this.getAttribute("month"), i = e ? nr(`${e}-01`) : t || /* @__PURE__ */ new Date(), r = i.getFullYear(), s = i.getMonth(), n = new Date(r, s, 1), a = new Date(r, s, 1 - n.getDay()), d = /* @__PURE__ */ new Date();
    let c = "";
    for (let l = 0; l < 42; l++) {
      const h = new Date(a.getFullYear(), a.getMonth(), a.getDate() + l), y = [
        "day",
        h.getMonth() !== s ? "other" : "",
        Pa(h, d) ? "today" : "",
        Pa(h, t) ? "selected" : ""
      ].filter(Boolean).join(" ");
      c += `<div class="${y}" data-date="${N1(h)}">${h.getDate()}</div>`;
    }
    return `<style>${x}${M1}</style>
      <div class="cal" role="grid">
        <div class="head">
          <span class="nav" data-prev>${_("chevronLeft", 15)}</span>
          <span class="title">${r} 年 ${s + 1} 月</span>
          <span class="nav" data-next>${_("chevronRight", 15)}</span>
        </div>
        <div class="grid">${E1.map((l) => `<div class="wd">${l}</div>`).join("")}${c}</div>
      </div>`;
  }
  bind() {
    const t = (e) => {
      const i = nr(this.getAttribute("month") + "-01") || nr(this.getAttribute("value")) || /* @__PURE__ */ new Date(), r = new Date(i.getFullYear(), i.getMonth() + e, 1);
      this.setAttribute("month", `${r.getFullYear()}-${Lr(r.getMonth() + 1)}`);
    };
    this.$("[data-prev]").addEventListener("click", () => t(-1)), this.$("[data-next]").addEventListener("click", () => t(1)), this.$$(".day").forEach((e) => e.addEventListener("click", () => {
      this.value = e.dataset.date, this.emit("change", { value: this.value });
    }));
  }
  get value() {
    return this.getAttribute("value") || "";
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
}
m("mfd-calendar", I1);
const P1 = (
  /* css */
  `
  :host { display: inline-flex; width: 180px; }
  .root { position: relative; width: 100%; }
  .control {
    display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; padding: 0 10px;
    background: var(--mfd-surface); border: 1px solid var(--mfd-border);
    border-bottom-color: var(--mfd-border-strong); border-radius: var(--mfd-radius); cursor: pointer;
  }
  .control:hover { background: var(--mfd-surface-hover); }
  .ico { display: inline-flex; align-items: center; justify-content: center; flex: none; }
  .ico svg { display: block; }
  .control .val { flex: 1; }
  .control .val.placeholder { color: var(--mfd-text-tertiary); }
  .clear { display: inline-flex; align-items: center; justify-content: center; flex: none; }
  .clear svg { display: block; }
  .pop { position: fixed; z-index: var(--mfd-z-popover); }
  .pop[hidden] { display: none; }
`
);
class hs extends v {
  static get observedAttributes() {
    return ["value", "placeholder", "disabled"];
  }
  html() {
    const t = this.getAttribute("value") || "";
    return `<style>${x}${P1}</style>
      <div class="root">
        <div class="control" role="button" tabindex="0">
          <span class="ico">${_("calendar", 15)}</span>
          <span class="val ${t ? "" : "placeholder"}">${f(t || this.getAttribute("placeholder") || "选择日期")}</span>
          ${t ? `<span class="clear" data-clear>${_("close", 12)}</span>` : ""}
        </div>
        <div class="pop" hidden><mfd-calendar value="${f(t)}"></mfd-calendar></div>
      </div>`;
  }
  bind() {
    this._detachFollow?.(), this._detachFollow = null;
    const t = this.$(".control"), e = this.$(".pop"), i = this.$("mfd-calendar"), r = () => {
      e.hidden || We(t, e, { placement: "bottom-start" });
    }, s = () => {
      e.hidden = !0, this._detachFollow?.(), this._detachFollow = null, typeof this._outside == "function" && (this._outside(), this._outside = null);
    };
    t.addEventListener("click", (n) => {
      if (n.target.closest("[data-clear]")) {
        this.value = "", this.emit("change", { value: "" });
        return;
      }
      if (this.has("disabled") || !e.hidden) return s();
      e.hidden = !1, requestAnimationFrame(r), this._detachFollow?.(), this._detachFollow = ls(r), this._outside = qe(this, s, { ignore: [e] });
    }), i.addEventListener("change", (n) => {
      this.value = n.detail.value, this.emit("change", { value: this.value }), s();
    });
  }
  get value() {
    return this.getAttribute("value") || "";
  }
  set value(t) {
    this.setAttribute("value", String(t ?? ""));
  }
  unbind() {
    this._detachFollow?.(), this._detachFollow = null, super.unbind?.();
  }
}
m("mfd-date-picker", hs);
const T1 = (
  /* css */
  `
  :host { display: inline-flex; width: 140px; }
  .root { position: relative; width: 100%; }
  .control { display: flex; align-items: center; gap: 8px; height: 32px; padding: 0 10px; cursor: pointer;
             background: var(--mfd-surface); border: 1px solid var(--mfd-border);
             border-bottom-color: var(--mfd-border-strong); border-radius: var(--mfd-radius); }
  .control:hover { background: var(--mfd-surface-hover); }
  .ico { display: inline-flex; align-items: center; justify-content: center; flex: none; }
  .ico svg { display: block; }
  .val { flex: 1; }
  .pop { position: fixed; z-index: var(--mfd-z-popover); display: flex; gap: 2px; padding: 8px;
         background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius-lg);
         box-shadow: var(--mfd-shadow-flyout); }
  .pop[hidden] { display: none; }
  .col { position: relative; width: 44px; height: 170px; overflow-y: auto; scrollbar-width: none; text-align: center; }
  .col::-webkit-scrollbar { display: none; }
  .col .pad { height: 68px; }
  .cell { height: 34px; line-height: 34px; border-radius: var(--mfd-radius-sm); cursor: pointer; font-size: 13px; }
  .cell:hover { background: var(--mfd-hover-color); }
  .cell.active { background: var(--mfd-accent); color: #fff; font-weight: 600; }
  .sep { line-height: 170px; color: var(--mfd-text-tertiary); }
`
);
class Rn extends v {
  static get observedAttributes() {
    return ["value", "seconds"];
  }
  html() {
    const [t = "00", e = "00", i = "00"] = String(this.getAttribute("value") || "00:00:00").split(":"), r = (s, n, a) => {
      const d = Array.from({ length: s }, (c, l) => {
        const h = Lr(l);
        return `<div class="cell ${h === n ? "active" : ""}" data-key="${a}" data-value="${h}">${h}</div>`;
      }).join("");
      return `<div class="col" data-col="${a}"><div class="pad"></div>${d}<div class="pad"></div></div>`;
    };
    return `<style>${x}${T1}</style>
      <div class="root">
        <div class="control" role="button" tabindex="0"><span class="ico">${_("clock", 15)}</span><span class="val">${f(String(this.getAttribute("value") || "00:00:00"))}</span></div>
        <div class="pop" hidden>
          ${r(24, t, "h")}<span class="sep">:</span>${r(60, e, "m")}
          ${this.has("seconds") ? `<span class="sep">:</span>${r(60, i, "s")}` : ""}
        </div>
      </div>`;
  }
  bind() {
    this._detachFollow?.(), this._detachFollow = null;
    const t = this.$(".control"), e = this.$(".pop"), i = () => {
      e.hidden || We(t, e, { placement: "bottom-start" });
    }, r = () => {
      e.hidden = !0, this._detachFollow?.(), this._detachFollow = null, typeof this._outside == "function" && (this._outside(), this._outside = null);
    };
    t.addEventListener("click", () => {
      if (!e.hidden) return r();
      e.hidden = !1, requestAnimationFrame(() => {
        i(), this.$$(".col").forEach((s) => {
          const n = s.querySelector(".cell.active");
          n && (s.scrollTop = n.offsetTop - 68);
        });
      }), this._detachFollow?.(), this._detachFollow = ls(i), this._outside = qe(this, r, { ignore: [e] });
    }), this.$$(".cell").forEach((s) => s.addEventListener("click", () => {
      const n = String(this.value || "00:00:00").split(":"), a = { h: 0, m: 1, s: 2 };
      n[a[s.dataset.key]] = s.dataset.value, this.value = n.slice(0, this.has("seconds") ? 3 : 2).join(":"), this.emit("change", { value: this.value });
    }));
  }
  get value() {
    return this.getAttribute("value") || "00:00:00";
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
  unbind() {
    this._detachFollow?.(), this._detachFollow = null, super.unbind?.();
  }
}
m("mfd-time-picker", Rn);
const L1 = (
  /* css */
  `
  :host { display: inline-flex; }
  .swatch { width: 32px; height: 32px; border-radius: 4px; cursor: pointer; position: relative;
            border: 1px solid var(--mfd-border-strong); overflow: hidden;
            background: ${Ts}; }
  .swatch .fill { position: absolute; inset: 0; background: var(--mfd-accent); }
  :host([size="medium"]) .swatch { width: 36px; height: 36px; }
  :host([size="small"]) .swatch { width: 28px; height: 28px; }
  :host([size="mini"]) .swatch { width: 24px; height: 24px; }
  :host([disabled]) .swatch { opacity: .5; cursor: not-allowed; }
  .pop { position: fixed; z-index: var(--mfd-z-popover); width: 300px; padding: 10px;
         background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
         border-radius: 8px; box-shadow: 0 8px 35px var(--mfd-shadow-color); }
  .pop[hidden] { display: none; }
  .picker { display: flex; gap: 12px; height: 180px; }
  .sv { position: relative; flex: 1; height: 180px; border-radius: 3px; overflow: hidden; cursor: crosshair;
        background: hsl(180, 100%, 50%); touch-action: none; }
  .sv::before { content: ''; position: absolute; inset: 0; background: linear-gradient(to right, #fff, rgba(255,255,255,0)); }
  .sv::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, #000, rgba(0,0,0,0)); }
  .sv .cursor { position: absolute; width: 8px; height: 8px; border: 2px solid #fff; border-radius: 50%;
                box-shadow: 0 0 0 1px rgba(0,0,0,.4); transform: translate(-50%,-50%); pointer-events: none; z-index: 2; }
  .hue { position: relative; width: 12px; height: 180px; border-radius: 6px; cursor: pointer; touch-action: none;
         background: linear-gradient(to bottom, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%); }
  .hue .cursor { position: absolute; left: -2px; width: 16px; height: 4px; border-radius: 2px; background: #fff;
                 border: 1px solid rgba(0,0,0,.3); box-shadow: 0 0 2px rgba(0,0,0,.4); transform: translateY(-50%); pointer-events: none; }
  .alpha { position: relative; height: 12px; margin-top: 12px; border-radius: 6px; cursor: pointer; touch-action: none;
           background: ${Ts}; }
  .alpha .bar { position: absolute; inset: 0; border-radius: 6px; }
  .alpha .cursor { position: absolute; top: 50%; width: 12px; height: 16px; border: 2px solid #fff; border-radius: 50%;
                   box-shadow: 0 0 0 1px rgba(0,0,0,.3); transform: translate(-50%,-50%); pointer-events: none; }
  .predefine { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .chip { position: relative; width: 20px; height: 20px; border-radius: 4px; cursor: pointer; overflow: hidden;
          border: 1px solid var(--mfd-border); background: ${Ts}; }
  .chip .fill { position: absolute; inset: 0; }
  .chip.selected { box-shadow: 0 0 0 2px var(--mfd-accent); }
  .footer { display: flex; align-items: center; gap: 6px; margin-top: 12px; }
  .footer input { flex: 1; min-width: 0; height: 26px; padding: 0 6px; font-size: 12px;
                  color: var(--mfd-text); background: var(--mfd-surface); border: 1px solid var(--mfd-border); border-radius: 3px; }
  .footer button { height: 26px; padding: 0 10px; font-size: 12px; cursor: pointer; color: var(--mfd-text);
                   background: var(--mfd-surface); border: 1px solid var(--mfd-border); border-radius: 3px; }
  .footer button.primary { color: #fff; background: var(--mfd-accent); border-color: var(--mfd-accent); }
  .footer button:hover { filter: brightness(.96); }
`
);
class uc extends v {
  static get observedAttributes() {
    return ["value", "show-alpha", "color-format", "size"];
  }
  constructor() {
    super(), this._hsv = { h: 180, s: 1, v: 1, a: 1 }, this._predefine = [];
  }
  get value() {
    return this.getAttribute("value") || "";
  }
  set value(t) {
    t ? this.setAttribute("value", String(t)) : this.removeAttribute("value");
  }
  get predefine() {
    return this._predefine;
  }
  set predefine(t) {
    this._predefine = Array.isArray(t) ? t : [], this._rendered && this.render();
  }
  html() {
    const t = this.value || "#009faa";
    this._hsv = Po(t);
    const e = this.has("show-alpha"), i = this.getAttribute("color-format") || (e ? "rgb" : "hex"), r = this._hsv, s = Ai(r.h, r.s, r.v);
    ue(r, "hex");
    const n = this._predefine.length ? this._predefine : oy;
    return `<style>${x}${L1}</style>
      <div class="swatch" data-trigger role="button" tabindex="0"><span class="fill" style="background:${f(t)}"></span></div>
      <div class="pop" hidden>
        <div class="picker">
          <div class="sv" data-sv style="background:hsl(${r.h},100%,50%)"><span class="cursor" style="left:${r.s * 100}%;top:${(1 - r.v) * 100}%"></span></div>
          <div class="hue" data-hue><span class="cursor" style="top:${(1 - r.h / 360) * 100}%"></span></div>
        </div>
        ${e ? `<div class="alpha" data-alpha><div class="bar" style="background:linear-gradient(to right,rgba(${s.r},${s.g},${s.b},0),rgba(${s.r},${s.g},${s.b},1))"></div><span class="cursor" style="left:${r.a * 100}%"></span></div>` : ""}
        <div class="predefine">${n.map((a) => {
      const d = Po(a), c = Ai(d.h, d.s, d.v);
      return `<div class="chip ${ue(d, i).toLowerCase() === ue(r, i).toLowerCase() ? "selected" : ""}" data-color="${f(a)}" title="${f(a)}"><span class="fill" style="background:rgba(${c.r},${c.g},${c.b},${d.a})"></span></div>`;
    }).join("")}</div>
        <div class="footer">
          <input data-input value="${f(ue(r, i))}" aria-label="颜色值" />
          <button data-clear>清空</button>
          <button class="primary" data-confirm>确定</button>
        </div>
      </div>`;
  }
  sync(t) {
    t !== "value" && (this._needRender = !0);
  }
  update() {
    if (!this._connected || !this._rendered) return;
    if (this._needRender) {
      this._needRender = !1, this.render();
      return;
    }
    if (!this.value) return;
    const t = this.$(".swatch .fill");
    t && (t.style.background = this.value);
  }
  bind() {
    this._detachFollow?.(), this._detachFollow = null, typeof this._outside == "function" && (this._outside(), this._outside = null);
    const t = this.$(".swatch"), e = this.$(".pop"), i = this._hsv, r = this.getAttribute("color-format") || (this.has("show-alpha") ? "rgb" : "hex"), s = () => {
      e.hidden || We(t, e, { placement: "bottom-start", gap: 6 });
    }, n = () => {
      e.hidden = !0, this._detachFollow?.(), this._detachFollow = null, typeof this._outside == "function" && (this._outside(), this._outside = null);
    }, a = () => {
      const g = Ai(i.h, i.s, i.v), w = this.$("[data-sv]"), N = w?.querySelector(".cursor");
      w && (w.style.background = `hsl(${i.h},100%,50%)`), N && (N.style.left = `${i.s * 100}%`, N.style.top = `${(1 - i.v) * 100}%`);
      const V = this.$("[data-hue] .cursor");
      V && (V.style.top = `${(1 - i.h / 360) * 100}%`);
      const Rt = this.$("[data-alpha] .cursor"), we = this.$("[data-alpha] .bar");
      Rt && (Rt.style.left = `${i.a * 100}%`), we && (we.style.background = `linear-gradient(to right,rgba(${g.r},${g.g},${g.b},0),rgba(${g.r},${g.g},${g.b},1))`);
      const No = this.$("[data-input]");
      No && (No.value = ue(i, r));
      const ni = this.$(".swatch .fill");
      ni && (ni.style.background = ue(i, "rgba")), this.$$(".chip").forEach((lo) => {
        const or = Po(lo.dataset.color);
        lo.classList.toggle("selected", ue(or, r).toLowerCase() === ue(i, r).toLowerCase());
      }), this.emit("active-change", { value: ue(i, r) });
    }, d = (g, w) => {
      const N = (V) => {
        w(V), a();
      };
      g.addEventListener("pointerdown", (V) => {
        if (this.has("disabled")) return;
        g.setPointerCapture(V.pointerId), N(V);
        const Rt = () => {
          g.removeEventListener("pointermove", N), g.removeEventListener("pointerup", Rt);
        };
        g.addEventListener("pointermove", N), g.addEventListener("pointerup", Rt);
      });
    }, c = this.$("[data-sv]");
    c && d(c, (g) => {
      const w = c.getBoundingClientRect();
      i.s = K((g.clientX - w.left) / w.width, 0, 1), i.v = 1 - K((g.clientY - w.top) / w.height, 0, 1);
    });
    const l = this.$("[data-hue]");
    l && d(l, (g) => {
      const w = l.getBoundingClientRect();
      i.h = K((g.clientY - w.top) / w.height, 0, 1) * 360;
    });
    const h = this.$("[data-alpha]");
    h && d(h, (g) => {
      const w = h.getBoundingClientRect();
      i.a = K((g.clientX - w.left) / w.width, 0, 1);
    });
    const y = () => {
      ue(i, r);
      const g = this.$("[data-input]");
      if (g && g.value.trim()) {
        const w = Po(g.value.trim());
        Object.assign(i, w);
      }
      this.value = ue(i, r), this.emit("change", { value: this.value }), this.emit("update:modelValue", { value: this.value }), n();
    };
    t.addEventListener("click", () => {
      if (!this.has("disabled")) {
        if (!e.hidden) return n();
        Object.assign(i, Po(this.value || "#009faa")), e.hidden = !1, requestAnimationFrame(() => {
          s(), a();
        }), this._detachFollow?.(), this._detachFollow = ls(s), this._outside = qe(this, n, { ignore: [e] });
      }
    }), this.$$(".chip").forEach((g) => g.addEventListener("click", () => {
      Object.assign(i, Po(g.dataset.color)), a();
    })), this.$("[data-clear]")?.addEventListener("click", () => {
      this.value = "", this.emit("change", { value: "" }), this.emit("update:modelValue", { value: "" }), n();
    }), this.$("[data-confirm]")?.addEventListener("click", y), this.$("[data-input]")?.addEventListener("keydown", (g) => {
      g.key === "Enter" && y();
    });
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._detachFollow?.(), this._detachFollow = null, typeof this._outside == "function" && (this._outside(), this._outside = null);
  }
}
m("mfd-color-picker", uc);
class Dn extends v {
  static get observedAttributes() {
    return ["tint", "blur", "radius"];
  }
  html() {
    const t = this.getAttribute("tint") || "auto", e = this.getAttribute("blur") || "30px", i = this.getAttribute("radius") || "8px", r = getComputedStyle(document.documentElement).getPropertyValue("--mfd-bg").trim(), s = t === "dark" || t === "auto" && (/#202020|#1|#2/.test(r) || document.documentElement.classList.contains("dark"));
    return `<style>${x}
      :host { display: block; }
      .acrylic { position: relative; border-radius: ${i}; overflow: hidden; isolation: isolate;
                 background: ${s ? "rgba(32, 32, 32, 0.784)" : "rgba(255, 255, 255, 0.706)"}; backdrop-filter: blur(${e}) saturate(1.5) brightness(1.03);
                 -webkit-backdrop-filter: blur(${e}) saturate(1.5) brightness(1.03);
                 border: 1px solid ${s ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.067)"}; }
      .acrylic::before { content: ''; position: absolute; inset: 0; pointer-events: none; z-index: -1;
                         background: url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2264%22 height=%2264%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22/></filter><rect width=%2264%22 height=%2264%22 filter=%22url(%23n)%22 opacity=%220.03%22/></svg>") center/64px 64px; }
      .inner { position: relative; padding: 16px; }
    </style><div class="acrylic"><div class="inner"><slot></slot></div></div>`;
  }
}
m("mfd-acrylic", Dn);
const F1 = (
  /* css */
  `
  :host { display: block; --mfd-titlebar-h: 40px; }
  :host([compact]) { --mfd-titlebar-h: 32px; }
  .bar {
    position: relative; display: flex; align-items: center; gap: 0;
    height: var(--mfd-titlebar-h); padding-left: 12px; box-sizing: border-box;
    background: var(--mfd-surface); border-bottom: 1px solid var(--mfd-border);
    -webkit-app-region: drag; -webkit-user-select: none; user-select: none; overflow: hidden;
  }
  /* 三段式布局：左区伸展、中间可放搜索框、右区伸展并右对齐，避免空插槽之间的 gap 挤掉窗口按钮 */
  .zone { display: flex; align-items: center; height: 100%; min-width: 0; }
  .zone.left { flex: 1 1 0; gap: 8px; }
  .zone.mid { flex: 0 1 auto; justify-content: center; -webkit-app-region: no-drag; }
  .zone.right { flex: 1 1 0; justify-content: flex-end; gap: 4px; -webkit-app-region: no-drag; }
  /* 窗口容器内使用：与窗口同色、无分隔线 */
  :host([flush]) .bar { background: transparent; border-bottom-color: transparent; }
  :host([transparent]) .bar { background: transparent; }
  .brand { display: flex; align-items: center; gap: 8px; flex: 0 1 auto; min-width: 0; }
  .icon { display: inline-grid; place-items: center; flex: none; width: 16px; height: 16px; }
  .icon img { width: 16px; height: 16px; object-fit: contain; display: block; }
  .title {
    font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; min-width: 0;
  }
  :host([inactive]) .title { color: var(--mfd-text-secondary); }
  :host([inactive]) .icon { opacity: .55; }
  .commands { display: flex; align-items: center; gap: 2px; margin-left: 6px; flex: none; -webkit-app-region: no-drag; }
  .actions { display: flex; align-items: center; gap: 4px; flex: none; -webkit-app-region: no-drag; }
  .controls { display: flex; align-items: stretch; height: 100%; flex: none; -webkit-app-region: no-drag; }
  .winbtn {
    width: 46px; height: 100%; display: inline-flex; align-items: center; justify-content: center;
    color: var(--mfd-text-secondary); cursor: default;
    transition: background-color 100ms var(--mfd-ease-fast), color 100ms var(--mfd-ease-fast);
  }
  .winbtn:hover { background: var(--mfd-hover-color); color: var(--mfd-text); }
  .winbtn:active { background: var(--mfd-press-color); }
  .winbtn:focus-visible { outline: 2px solid var(--mfd-accent); outline-offset: -2px; }
  .winbtn.close:hover { background: #e81123; color: #fff; }
  .winbtn.close:active { background: #f1707a; color: #fff; }
  :host([compact]) .winbtn { width: 40px; }
  .winbtn svg { width: 11px; height: 11px; }
  .winbtn.help svg { width: 14px; height: 14px; }
`
), Fs = {
  help: { icon: "help", label: "帮助", event: "window-help" },
  min: { icon: "minimize", label: "最小化", event: "window-min" },
  max: { icon: "maximize", label: "最大化", event: "window-max" },
  close: { icon: "closeWindow", label: "关闭", event: "window-close" }
};
class H1 extends v {
  static get observedAttributes() {
    return ["title", "icon", "icon-color", "window-buttons", "controls", "maximized", "inactive", "compact", "flush", "transparent"];
  }
  _controls() {
    if (this.getAttribute("window-buttons") === "false") return [];
    const t = this.getAttribute("controls");
    return t ? t.split(",").map((e) => e.trim()).filter((e) => Fs[e]) : ["min", "max", "close"];
  }
  html() {
    const t = this.getAttribute("icon"), e = t && (/^(https?:|data:|blob:|\/|\.\.?\/)/.test(t) || /\.(png|jpe?g|gif|svg|webp|avif|ico)$/i.test(t)), i = t ? e ? `<img src="${f(encodeURI(t))}" alt="" />` : _(t, 16) : "", r = this.hasAttribute("maximized"), s = this.getAttribute("icon-color"), n = this._controls().map((a) => {
      const d = Fs[a], c = _(a === "max" && r ? "restore" : d.icon, 12);
      return `<span class="winbtn ${a}" data-ctrl="${a}" tabindex="0" role="button"
        aria-label="${r && a === "max" ? "向下还原" : d.label}" title="${r && a === "max" ? "向下还原" : d.label}">${c}</span>`;
    }).join("");
    return `<style>${x}${F1}</style>
      <div class="bar" part="bar">
        <div class="zone left">
          ${i || this.getAttribute("title") ? `<div class="brand">
            ${i ? `<span class="icon"${s ? ` style="color:${f(s)}"` : ""}>${i}</span>` : ""}
            <span class="title">${f(this.getAttribute("title") || "")}</span>
          </div>` : ""}
          <div class="commands"><slot name="leading"></slot></div>
        </div>
        <div class="zone mid"><slot></slot></div>
        <div class="zone right">
          <div class="actions"><slot name="actions"></slot></div>
          <div class="controls" part="controls">${n}</div>
        </div>
      </div>`;
  }
  bind() {
    const t = this.$(".bar");
    t && (this.$$("[data-ctrl]").forEach((e) => {
      const i = (r) => {
        r.stopPropagation();
        const s = e.dataset.ctrl, n = Fs[s];
        n && (s === "max" ? this.emit("window-max", { maximized: !this.hasAttribute("maximized") }) : this.emit(n.event, {}));
      };
      e.addEventListener("click", i), e.addEventListener("keydown", (r) => {
        (r.key === "Enter" || r.key === " ") && (r.preventDefault(), i(r));
      });
    }), t.addEventListener("pointerdown", (e) => {
      e.button !== 0 || this._blocked(e) || this.emit("mfd-titlebar-dragstart", {
        clientX: e.clientX,
        clientY: e.clientY,
        pointerId: e.pointerId,
        button: e.button
      });
    }), t.addEventListener("dblclick", (e) => {
      this._blocked(e) || this.emit("window-dblclick", {});
    }));
  }
  /** 判断事件起点是否落在交互控件上（插槽内容会重定向 target，用 composedPath 取原始节点） */
  _blocked(t) {
    const e = t.composedPath?.()[0] || t.target;
    return e instanceof Element ? !!e.closest('.no-drag, [data-ctrl], [data-no-drag], button, a, input, select, textarea, [contenteditable="true"], mfd-button, mfd-icon-button, mfd-select, mfd-combo-box, mfd-search-box') : !0;
  }
}
m("mfd-title-bar", H1);
const O1 = (
  /* css */
  `
  :host { display: block; }
  .card { display: flex; align-items: center; gap: 16px; min-height: 68px; padding: 12px 16px;
          border: 1px solid var(--mfd-border); border-radius: var(--mfd-radius); background: var(--mfd-card-bg);
          flex-wrap: wrap; }
  .info { flex: 1 1 160px; min-width: 140px; }
  .title { font-size: 14px; font-weight: 600; }
  .desc { font-size: 12px; color: var(--mfd-text-secondary); margin-top: 2px; }
  .action { flex: 0 0 auto; display: flex; align-items: center; margin-left: auto; justify-content: var(--mfd-form-control-align, flex-end); }
  /* form-aware：在 mfd-form 内时标签列按容器配置定宽，控件右对齐并受控最大宽度 */
  :host([inform]) .card { flex-wrap: nowrap; }
  :host([inform]) .info { flex: 0 0 var(--mfd-form-label-width, 200px); min-width: 0; }
  :host([inform]) .action { justify-content: var(--mfd-form-control-align, flex-end); }
  :host([inform]) .action ::slotted(*) { max-width: var(--mfd-form-control-max, none); }
  .range { display: flex; align-items: center; gap: 10px; min-width: 0; }
  .range mfd-slider { width: 150px; }
  .range .pct { min-width: 34px; text-align: right; color: var(--mfd-text-secondary); font-size: 13px; }
  .lead-icon { display: inline-flex; flex: none; color: var(--mfd-text-secondary); }
  .help { display: inline-flex; flex: none; margin-left: 4px; color: var(--mfd-text-tertiary); cursor: help; }
  .help svg { width: 14px; height: 14px; }
  .title-line { display: flex; align-items: center; }
  .expand-btn { display: inline-flex; align-items: center; justify-content: center; flex: none;
                width: 24px; height: 24px; border-radius: 4px; cursor: pointer; color: var(--mfd-text-secondary); }
  .expand-btn:hover { background: var(--mfd-hover-color); }
  :host([expanded]) .expand-btn { transform: rotate(180deg); }
  .expand-body { display: none; padding: 0 16px 14px; color: var(--mfd-text-secondary); font-size: 13px; }
  :host([expanded]) .expand-body { display: block; }
`
);
class R1 extends v {
  static get observedAttributes() {
    return ["title", "description", "type", "value", "min", "max", "icon", "expandable", "expanded", "help"];
  }
  connectedCallback() {
    super.connectedCallback();
    const t = this.closest("mfd-form");
    this.toggleAttribute("inform", !!t), this.has("expandable") && !this.hasAttribute("expanded") && !this.hasAttribute("collapsed") && t?.getAttribute("expand-mode") === "expanded" && this.setAttribute("expanded", "");
  }
  attributeChangedCallback(t, e, i) {
    if (e !== i) {
      if (t === "value" || t === "expanded") {
        const r = this.$(".pct");
        t === "value" && r && (r.textContent = `${i}%`);
        return;
      }
      super.attributeChangedCallback(t, e, i);
    }
  }
  html() {
    const t = this.getAttribute("type") || "custom";
    let e = '<slot name="action"></slot>';
    if (t === "switch") e = `<mfd-switch ${this.has("value") ? "checked" : ""}></mfd-switch>`;
    else if (t === "range") {
      const s = this.getNum("value", 50);
      e = `<div class="range"><mfd-slider min="${this.getNum("min", 0)}" max="${this.getNum("max", 100)}" value="${s}"></mfd-slider><span class="pct">${s}%</span></div>`;
    } else t === "primary" ? e = '<mfd-button variant="primary">设置</mfd-button>' : t === "hyperlink" ? e = '<mfd-button variant="link">了解更多 →</mfd-button>' : t === "color" && (e = "<mfd-color-picker></mfd-color-picker>");
    const i = this.getAttribute("icon"), r = this.has("expandable");
    return `<style>${x}${O1}</style>
      <div class="card">
        ${i ? `<span class="lead-icon">${_(i, 18)}</span>` : ""}
        <div class="info"><div class="title-line"><span class="title">${f(this.getAttribute("title") || "")}</span>
          ${this.getAttribute("help") ? `<span class="help" title="${f(this.getAttribute("help"))}">${_("help", 14)}</span>` : ""}</div>
          <div class="desc">${f(this.getAttribute("description") || "")}</div></div>
        <div class="action">${e}
          ${r ? `<span class="expand-btn" data-expand role="button" tabindex="0" aria-label="展开">${_("chevronDown", 14)}</span>` : ""}
        </div>
      </div>
      ${r ? '<div class="expand-body"><slot name="expand"></slot></div>' : ""}`;
  }
  bind() {
    const t = this.$("[data-expand]"), e = () => this.toggleAttribute("expanded");
    t?.addEventListener("click", e), t?.addEventListener("keydown", (s) => {
      (s.key === "Enter" || s.key === " ") && (s.preventDefault(), e());
    }), this.$("mfd-switch")?.addEventListener("change", (s) => {
      this.toggleAttribute("value", s.detail.checked), this.emit("change", { value: s.detail.checked });
    }), this.$("mfd-slider")?.addEventListener("input", (s) => {
      this.setAttribute("value", String(s.detail.value)), this.$(".pct").textContent = `${s.detail.value}%`, this.emit("change", { value: s.detail.value });
    }), this.$("mfd-color-picker")?.addEventListener("change", (s) => this.emit("change", { value: s.detail.value }));
  }
}
m("mfd-settings-card", R1);
const D1 = {
  xs: "(max-width: 767px)",
  sm: "(min-width: 768px)",
  md: "(min-width: 992px)",
  lg: "(min-width: 1200px)",
  xl: "(min-width: 1920px)"
}, $i = ["xs", "sm", "md", "lg", "xl"], ar = (o) => `${(Number(o) / 24 * 100).toFixed(8)}%`;
function Ta(o) {
  if (o == null) return "";
  const t = typeof o == "object" ? o : { span: o }, e = [];
  return t.span != null && (e.push(`width:${ar(t.span)}`), Number(t.span) === 0 && e.push("display:none")), t.offset != null && e.push(`margin-left:${ar(t.offset)}`), t.pull != null && e.push("position:relative", `right:${ar(t.pull)}`), t.push != null && e.push("position:relative", `left:${ar(t.push)}`), e.join(";");
}
const V1 = (
  /* css */
  `
  :host {
    display: block; position: relative; box-sizing: border-box;
    margin-left: calc(var(--mfd-row-gutter, 0px) / -2);
    margin-right: calc(var(--mfd-row-gutter, 0px) / -2);
  }
  :host::before, :host::after { display: table; content: ''; }
  :host::after { clear: both; }
  :host([type="flex"]) { display: flex; }
  :host([type="flex"])::before, :host([type="flex"])::after { display: none; }
  /* gap：行内子元素最小间距（el-row 式 gap），min-height：行最小高度，中线对齐由 align=middle 控制 */
  :host([type="flex"]) { gap: var(--mfd-row-gap, 0px); min-height: var(--mfd-row-min-height, 0); align-items: center; }
  :host([type="flex"][justify="end"]) { justify-content: flex-end; }
  :host([type="flex"][justify="center"]) { justify-content: center; }
  :host([type="flex"][justify="space-between"]) { justify-content: space-between; }
  :host([type="flex"][justify="space-around"]) { justify-content: space-around; }
  :host([type="flex"][align="top"]) { align-items: flex-start; }
  :host([type="flex"][align="middle"]) { align-items: center; }
  :host([type="flex"][align="bottom"]) { align-items: flex-end; }
  :host([type="flex"][no-wrap]) { flex-wrap: nowrap; }
`
);
class j1 extends v {
  static get observedAttributes() {
    return ["gutter", "type", "justify", "align", "gap", "min-height", "no-wrap"];
  }
  html() {
    const t = this.getNum("gutter", 0), e = (n) => n != null && /^\d+(\.\d+)?$/.test(n.trim()) ? `${n}px` : n, i = e(this.getAttribute("gap")), r = e(this.getAttribute("min-height")), s = [
      `--mfd-row-gutter: ${t}px`,
      i != null ? `--mfd-row-gap: ${f(i)}` : "",
      r != null ? `--mfd-row-min-height: ${f(r)}` : ""
    ].filter(Boolean).join(";");
    return `<style>${x}${V1}
      :host { ${s}; }
    </style><slot></slot>`;
  }
}
m("mfd-row", j1);
class pc extends v {
  static get observedAttributes() {
    return ["span", "offset", "pull", "push", ...$i];
  }
  constructor() {
    super(), $i.forEach((t) => {
      this[`_${t}`] = void 0;
    });
  }
  // 响应式属性支持对象（DOM 属性）与数字（attribute）
  _get(t, e) {
    const i = this[`_${t}`];
    return i ?? (this.hasAttribute(t) ? this.getAttribute(t) : e);
  }
  html() {
    const t = Ta({
      span: this._get("span", 24),
      offset: this._get("offset", 0),
      pull: this._get("pull", 0),
      push: this._get("push", 0)
    }), e = $i.map((i) => {
      const r = this._get(i, null);
      if (r == null) return "";
      const s = Ta(r);
      return s ? `@media only screen and ${D1[i]}{:host{${s}}}` : "";
    }).join("");
    return `<style>${x}
      :host { display: block; box-sizing: border-box; float: left; position: relative;
              padding-left: calc(var(--mfd-row-gutter, 0px) / 2);
              padding-right: calc(var(--mfd-row-gutter, 0px) / 2); ${t} }
      ${e}
    </style><slot></slot>`;
  }
  sync(t) {
    $i.includes(t) && (this[`_${t}`] = void 0);
  }
}
$i.forEach((o) => {
  Object.defineProperty(pc.prototype, o, {
    configurable: !0,
    get() {
      return this._get(o, null);
    },
    set(t) {
      this[`_${o}`] = t, this._rendered && this.render();
    }
  });
});
m("mfd-col", pc);
const W1 = (
  /* css */
  `
  :host { display: flex; flex-direction: row; flex: 1; flex-basis: auto; box-sizing: border-box; min-width: 0; }
  :host([vertical]) { flex-direction: column; }
`
);
class q1 extends v {
  static get observedAttributes() {
    return ["direction"];
  }
  connectedCallback() {
    super.connectedCallback(), this._observer = new MutationObserver(() => this._resolveDirection()), this._observer.observe(this, { childList: !0 }), requestAnimationFrame(() => this._resolveDirection());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._observer?.disconnect();
  }
  _resolveDirection() {
    const t = this.getAttribute("direction");
    if (t === "vertical") return this.setAttribute("vertical", "");
    if (t === "horizontal") return this.removeAttribute("vertical");
    Array.from(this.children).some((i) => /^MFD-(HEADER|FOOTER)$/.test(i.tagName)) ? this.setAttribute("vertical", "") : this.removeAttribute("vertical");
  }
  html() {
    return `<style>${x}${W1}</style><slot></slot>`;
  }
}
m("mfd-container", q1);
const Vn = (
  /* css */
  `
  :host { display: block; box-sizing: border-box; flex-shrink: 0; }
`
), X1 = (
  /* css */
  `
  ${Vn}
  :host { padding: 0 20px; }
  :host([no-padding]) { padding: 0; }
`
);
class U1 extends v {
  static get observedAttributes() {
    return ["height", "no-padding"];
  }
  html() {
    return `<style>${x}${X1}</style><slot></slot>`;
  }
  connectedCallback() {
    this.hasAttribute("height") || this.setAttribute("height", "60px"), super.connectedCallback();
  }
  sync(t) {
    t === "height" && (this.style.height = this.getAttribute("height") || "60px");
  }
}
m("mfd-header", U1);
const G1 = (
  /* css */
  `
  ${Vn}
  :host { overflow: hidden; }
  /* no-scroll：滚动由内部内容自行处理（如文档站侧栏包了 mfd-scrollbar），
     不再产生内部滚动容器，避免 sticky 相对它定位而失效 */
  :host([no-scroll]) { overflow: visible; }
  .scroll-host { position: relative; width: 100%; height: 100%; }
  .scroll { width: 100%; height: 100%; overflow: auto; }
`
);
class Y1 extends v {
  static get observedAttributes() {
    return ["width", "no-scroll"];
  }
  html() {
    const t = this.has("no-scroll") ? "<slot></slot>" : '<div class="scroll-host"><div class="scroll"><slot></slot></div></div>';
    return `<style>${x}${G1}</style>${t}`;
  }
  connectedCallback() {
    this.hasAttribute("width") || this.setAttribute("width", "300px"), super.connectedCallback();
  }
  sync(t) {
    t === "width" && (this.style.width = this.getAttribute("width") || "300px");
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = null;
    const t = this.$(".scroll");
    t && (this._autoScrollbar = Jt(t, this.$(".scroll-host"), { vertical: !0, horizontal: !1, gutter: !0 }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
m("mfd-aside", Y1);
const K1 = (
  /* css */
  `
  ${Vn}
  :host { padding: 0 20px; }
  :host([no-padding]) { padding: 0; }
`
);
class Z1 extends v {
  static get observedAttributes() {
    return ["height", "no-padding"];
  }
  html() {
    return `<style>${x}${K1}</style><slot></slot>`;
  }
  connectedCallback() {
    this.hasAttribute("height") || this.setAttribute("height", "60px"), super.connectedCallback();
  }
  sync(t) {
    t === "height" && (this.style.height = this.getAttribute("height") || "60px");
  }
}
m("mfd-footer", Z1);
const J1 = (
  /* css */
  `
  :host { display: block; flex: 1; flex-basis: auto; overflow: hidden; box-sizing: border-box; padding: 20px; }
  :host([no-padding]) { padding: 0; }
  :host([no-scroll]) { overflow: visible; }
  .scroll-host { position: relative; width: 100%; height: 100%; }
  .scroll { width: 100%; height: 100%; overflow: auto; }
`
);
class Q1 extends v {
  static get observedAttributes() {
    return ["no-scroll", "no-padding"];
  }
  html() {
    const t = this.has("no-scroll") ? "<slot></slot>" : '<div class="scroll-host"><div class="scroll"><slot></slot></div></div>';
    return `<style>${x}${J1}</style>${t}`;
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = null;
    const t = this.$(".scroll");
    t && (this._autoScrollbar = Jt(t, this.$(".scroll-host"), { vertical: !0, horizontal: !0, gutter: !0 }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
m("mfd-main", Q1);
const t$ = (
  /* css */
  `
  :host { display: block; box-sizing: border-box; }
  .form { display: flex; flex-direction: column; gap: var(--mfd-form-gap, 12px); width: 100%; }
  :host([inline]) .form { flex-direction: row; flex-wrap: wrap; align-items: flex-start; }
`
);
class e$ extends v {
  static get observedAttributes() {
    return ["label-width", "label-align", "control-align", "gap", "control-max", "inline", "expand-mode", "row-height", "item-gap"];
  }
  connectedCallback() {
    super.connectedCallback(), this._syncVars();
  }
  attributeChangedCallback(t, e, i) {
    e !== i && (this._syncVars(), super.attributeChangedCallback(t, e, i));
  }
  /** 变量写在宿主上：插槽子元素在 light DOM，只有宿主变量才能继承给它们 */
  _syncVars() {
    Object.entries({
      "label-width": "--mfd-form-label-width",
      "label-align": "--mfd-form-label-align",
      "control-align": "--mfd-form-control-align",
      gap: "--mfd-form-gap",
      "control-max": "--mfd-form-control-max",
      "row-height": "--mfd-form-row-height",
      "item-gap": "--mfd-form-item-gap"
    }).forEach(([e, i]) => {
      const r = this.getAttribute(e);
      r ? this.style.setProperty(i, r) : this.style.removeProperty(i);
    });
  }
  html() {
    return `<style>${x}${t$}</style>
      <div class="form" part="form"><slot></slot></div>`;
  }
}
m("mfd-form", e$);
const o$ = (
  /* css */
  `
  :host { display: block; }
  .row {
    display: grid; grid-template-columns: var(--mfd-form-label-width, 120px) minmax(0, 1fr);
    align-items: center; gap: var(--mfd-form-item-gap, 12px);
    min-height: var(--mfd-form-row-height, 40px);
  }
  /* 标签列 auto：按内容宽度自适应；form 的 label-width="auto" 会下传同名变量 */
  :host([label-width="auto"]) .row { grid-template-columns: max-content minmax(0, 1fr); }
  /* full：只有控件、无标签列时跨满整行（如整行说明、按钮行） */
  :host([full]) .row { grid-template-columns: minmax(0, 1fr); }
  :host([full]) .label { display: none; }
  .label {
    font-size: 14px; color: var(--mfd-text-secondary);
    text-align: var(--mfd-form-label-align, right);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .control { display: flex; align-items: center; min-width: 0; justify-content: var(--mfd-form-control-align, stretch); gap: var(--mfd-form-item-gap, 12px); }
  .control ::slotted(*) { max-width: var(--mfd-form-control-max, none); }
  /* actions：右操作栏，放一组按钮（安装/卸载等），右对齐且按钮间留间距 */
  .actions { display: inline-flex; align-items: center; gap: 8px; margin-left: auto; flex: none; }
  .actions:empty { display: none; }
  .required .label::before { content: '*'; color: var(--mfd-accent); margin-right: 4px; }
`
);
class i$ extends v {
  static get observedAttributes() {
    return ["label", "required", "full"];
  }
  html() {
    const t = this.getAttribute("label") || "", e = this.has("required");
    return `<style>${x}${o$}</style>
      <div class="row ${e ? "required" : ""}" part="row">
        <div class="label" part="label"><slot name="label">${f(t)}</slot></div>
        <div class="control" part="control"><slot></slot><span class="actions" part="actions"><slot name="actions"></slot></span></div>
      </div>`;
  }
}
m("mfd-form-item", i$);
function bi(o, t, e = 0) {
  if (o == null || o === "") return e;
  const i = String(o).trim();
  if (i.endsWith("%")) return Math.max(0, t * parseFloat(i) / 100);
  const r = parseFloat(i);
  return Number.isFinite(r) ? Math.max(0, r) : e;
}
const La = (o, t, e) => Math.min(Math.max(o, t), Math.max(t, e)), r$ = (
  /* css */
  `
  :host { display: block; box-sizing: border-box; width: 100%; height: 100%; min-width: 0; min-height: 0; }
  .split { display: flex; width: 100%; height: 100%; min-width: 0; min-height: 0; }
  :host([direction="vertical"]) .split { flex-direction: column; }
`
);
class s$ extends v {
  static get observedAttributes() {
    return ["direction", "gutter"];
  }
  html() {
    return `<style>${x}${r$}</style><div class="split" part="split"><slot></slot></div>`;
  }
  get _vertical() {
    return this.getAttribute("direction") === "vertical";
  }
  connectedCallback() {
    super.connectedCallback(), this._ro = new ResizeObserver(() => this._syncPanes()), this._ro.observe(this), requestAnimationFrame(() => this._syncPanes());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._ro?.disconnect();
  }
  _panes() {
    return Array.from(this.children).filter((t) => t.localName === "mfd-split-pane");
  }
  _syncPanes() {
    const t = this._panes(), e = t[t.length - 1];
    t.forEach((i) => {
      i.setAttribute("data-dir", this._vertical ? "vertical" : "horizontal"), i.toggleAttribute("data-last", i === e);
    });
  }
  bind() {
    this._syncPanes?.();
  }
  sync() {
    this._syncPanes?.();
  }
}
m("mfd-split", s$);
const n$ = (
  /* css */
  `
  :host { display: block; position: relative; flex: 0 0 auto; box-sizing: border-box;
          min-width: 0; min-height: 0; overflow: visible; background: var(--mfd-split-pane-bg, transparent);
          transition: flex-basis 180ms var(--mfd-ease-out); }
  /* 拖拽过程中关闭过渡，避免手柄跟手延迟；折叠/收起等程序化改尺寸时保留滑动动画 */
  :host([dragging]) { transition: none; }
  /* 默认（纯布局）：内容区绝对铺满宿主，flex 纵向，slotted 子元素直接作为 flex 项，
     天然填满并随面板尺寸自适应；overflow:hidden 只裁剪不产生多余滚动条。
     需要整块滚动时给面板加 scroll 属性。 */
  .content { position: absolute; inset: 0; display: flex; flex-direction: column;
             min-width: 0; min-height: 0; overflow: hidden; box-sizing: border-box;
             padding: var(--mfd-split-pane-padding, 0); }
  /* scroll 模式：内容整体放入自绘滚动容器（opt-in）。默认纵向滚动、禁止横向滚动条；
     scroll-x 才允许横向（如代码区）。 */
  .scroll-host { position: absolute; inset: 0; overflow: hidden; }
  .scroll { width: 100%; height: 100%; overflow-y: auto; overflow-x: hidden; box-sizing: border-box;
            padding: var(--mfd-split-pane-padding, 0); }
  /* padding 与自绘滚动条 gutter 叠加：右侧/底部额外留滚动条位，避免二者互相覆盖 */
  .scroll.mfd-ab-gutter.mfd-ab-has-v { padding-right: calc(var(--mfd-split-pane-padding, 0px) + var(--mfd-ab-gutter, 10px)); }
  .scroll.mfd-ab-gutter.mfd-ab-has-h { padding-bottom: calc(var(--mfd-split-pane-padding, 0px) + var(--mfd-ab-gutter-h, 10px)); }
  :host([scroll-x]) .scroll { overflow-x: auto; }
  /* align=center：内容在交叉轴（水平方向）自适应宽度并居中；默认 stretch 填满面板 */
  :host([align="center"]) .content, :host([align="center"]) .scroll { align-items: center; }
  :host([align="center"]) .scroll { display: flex; flex-direction: column; }
  /* divider：组件提供的常驻分隔线（水平面板画右缘、垂直面板画下缘），默认不显示，加 divider 开启；
     最后一块面板不画。用 --mfd-split-pane-divider 改颜色。 */
  :host([divider]:not([divider="false"]):not([data-last]))::after {
    content: ''; position: absolute; z-index: 7; pointer-events: none;
    background: var(--mfd-split-pane-divider, var(--mfd-border));
  }
  :host([divider][data-dir="horizontal"]:not([data-last]))::after { top: 0; bottom: 0; right: 0; width: 1px; }
  :host([divider][data-dir="vertical"]:not([data-last]))::after { left: 0; right: 0; bottom: 0; height: 1px; }
  /* 手柄覆盖整条可调轴，沿轴两端各延伸 2px，跨分割线内外各 2px */
  .handle {
    position: absolute; z-index: 8; background: transparent; touch-action: none;
  }
  :host([data-dir="horizontal"]) .handle { top: -2px; bottom: -2px; right: -2px; width: 4px; cursor: col-resize; }
  :host([data-dir="vertical"]) .handle { left: -2px; right: -2px; bottom: -2px; height: 4px; cursor: row-resize; }
  :host([data-last]) .handle, :host([no-resize]:not([no-resize="false"])) .handle { display: none; }
  .handle::after {
    content: ''; position: absolute; inset: 0; background: transparent;
    transition: background-color 120ms;
  }
  .handle:hover::after, :host([dragging]) .handle::after { background: var(--mfd-accent); }
  :host([dragging]) { user-select: none; }
`
);
class a$ extends v {
  static get observedAttributes() {
    return ["size", "min", "max", "collapsed", "scrollable", "scroll-x", "no-resize", "padding", "data-dir", "data-last"];
  }
  get _vertical() {
    return this.getAttribute("data-dir") === "vertical";
  }
  _base() {
    const t = this.parentElement;
    return t ? this._vertical ? t.clientHeight : t.clientWidth : 0;
  }
  _sizeFromStyle() {
    const t = this._vertical;
    return this.getBoundingClientRect()[t ? "height" : "width"];
  }
  /** 固定尺寸：flex 用 0 0 Npx，主轴尺寸明确 */
  _applySize(t) {
    this.style.flex = `0 0 ${Math.round(t)}px`;
  }
  /** 程序化设置尺寸（供外部折叠/展开调用），静默回写 size 属性 */
  setSize(t) {
    const e = this._base() || 0, i = bi(this.getAttribute("min"), e, 0), r = bi(this.getAttribute("max"), e, e || 1 / 0), s = La(Math.round(t), i, r);
    return this._applySize(s), this._suppressUpdate = !0, this.setAttribute("size", `${s}px`), this._suppressUpdate = !1, s;
  }
  /** 弹性尺寸：flex:1 1 0 吸收剩余空间 */
  _applyFlexible() {
    this.style.flex = "1 1 0";
  }
  _initSize() {
    if (this._drag) return;
    if (this.hasAttribute("collapsed")) {
      this._applySize(0);
      return;
    }
    const t = this.getAttribute("size");
    t != null ? this._applySize(bi(t, this._base(), 160)) : this._applyFlexible();
  }
  html() {
    const t = this.has("scrollable") ? '<div class="scroll-host"><div class="scroll" part="scroll"><slot></slot></div></div>' : '<div class="content" part="content"><slot></slot></div>';
    return `<style>${x}${n$}</style>${t}
      <div class="handle" part="handle" title="拖动调整 · 双击折叠"></div>`;
  }
  connectedCallback() {
    super.connectedCallback(), this._initSize(), requestAnimationFrame(() => this._initSize());
  }
  sync(t) {
    if (t === "collapsed" && this._initSize(), t === "padding") {
      const e = this.getAttribute("padding");
      this.style.setProperty("--mfd-split-pane-padding", e == null ? "" : /^[\d.]+$/.test(e) ? `${e}px` : e), this._suppressUpdate = !0, queueMicrotask(() => {
        this._suppressUpdate = !1;
      });
    }
  }
  update() {
    this._suppressUpdate || !this._connected || super.update();
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = null;
    const t = this.$(".scroll");
    t && (this._autoScrollbar = Jt(t, this.$(".scroll-host"), {
      vertical: !0,
      horizontal: this.has("scroll-x"),
      gutter: !0,
      persist: { vertical: !0 }
    }));
    const e = this.$(".handle");
    e && (e.onpointerdown = (i) => this._onDragStart(i, e), e.ondblclick = () => this.toggleAttribute("collapsed", !this.has("collapsed")));
  }
  _onDragStart(t, e) {
    if (this.has("collapsed") || this.has("no-resize")) return;
    t.preventDefault(), e.setPointerCapture(t.pointerId), this.toggleAttribute("dragging", !0);
    const i = this._vertical, r = i ? t.clientY : t.clientX, s = this._sizeFromStyle(), n = this._base(), a = bi(this.getAttribute("min"), n, 40), d = bi(this.getAttribute("max"), n, n || 1 / 0);
    let c = Math.round(s);
    const l = (y) => {
      const g = i ? y.clientY : y.clientX, w = La(s + (g - r), a, d);
      c = Math.round(w), this._applySize(c), this.emit("resize", { size: c });
    }, h = () => {
      e.removeEventListener("pointermove", l), e.removeEventListener("pointerup", h), e.removeEventListener("pointercancel", h), this.removeAttribute("dragging"), this.getAttribute("size") !== `${c}px` && (this._suppressUpdate = !0, this.setAttribute("size", `${c}px`), this._suppressUpdate = !1);
    };
    e.addEventListener("pointermove", l), e.addEventListener("pointerup", h), e.addEventListener("pointercancel", h);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
m("mfd-split-pane", a$);
const l$ = (
  /* css */
  `
  :host { display: flex; flex-direction: column; box-sizing: border-box; min-width: 0; min-height: 0;
          background: var(--mfd-panel-bg, var(--mfd-surface)); border: 1px solid var(--mfd-border);
          border-radius: var(--mfd-radius-lg, 8px); overflow: hidden; }
  :host([borderless]) { border-color: transparent; border-radius: 0; background: transparent; }
  .head { flex: none; display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 0 12px;
          border-bottom: 1px solid var(--mfd-border-subtle); font-size: 13px; font-weight: 600;
          cursor: default; user-select: none; }
  :host([collapsible]) .head { cursor: pointer; }
  :host([collapsed]) .head { border-bottom-color: transparent; }
  .head .title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .chev { display: inline-flex; transition: transform 150ms var(--mfd-ease-fast); }
  :host([collapsed]) .chev { transform: rotate(-90deg); }
  :host([borderless]) .head { border-bottom-color: transparent; }
  .body { flex: 1; min-height: 0; display: flex; flex-direction: column; overflow: hidden; }
  :host([collapsed]) .body { display: none; }
  .scroll-host { position: relative; flex: 1; min-height: 0; overflow: hidden; }
  .scroll { width: 100%; height: 100%; overflow: auto; box-sizing: border-box; }
`
);
class d$ extends v {
  static get observedAttributes() {
    return ["title", "collapsible", "collapsed", "borderless", "no-scroll"];
  }
  html() {
    const t = f(this.getAttribute("title") || ""), e = this.has("collapsible") ? `<span class="chev">${_("chevronDown", 14)}</span>` : "", i = this.has("no-scroll") ? "<slot></slot>" : '<div class="scroll-host"><div class="scroll" part="scroll"><slot></slot></div></div>';
    return `<style>${x}${l$}</style>
      <div class="head" part="head">
        <span class="title">${t}<slot name="title"></slot></span>
        <slot name="actions"></slot>${e}
      </div>
      <div class="body" part="body">${i}</div>`;
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = null;
    const t = this.$(".scroll");
    if (t && (this._autoScrollbar = Jt(t, this.$(".scroll-host"), { vertical: !0, horizontal: !0, gutter: !0 })), this.has("collapsible")) {
      const e = this.$(".head");
      e && (e.onclick = () => this.toggleAttribute("collapsed", !this.has("collapsed")));
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
m("mfd-panel", d$);
const c$ = (o) => !!o && (/^(https?:|data:|blob:|\/|\.\.?\/)/.test(o) || /\.(png|jpe?g|gif|svg|webp|avif|ico)$/i.test(o));
function fc(o, t, e = 24) {
  const i = e;
  return c$(o) ? `<span class="app-tile" style="width:${i}px;height:${i}px;background-image:url('${f(encodeURI(o))}')"></span>` : `<span class="app-tile" style="width:${i}px;height:${i}px;--tile-color:${f(t || "var(--mfd-accent)")}">${_(o || "apps", Math.round(i * 0.58))}</span>`;
}
const gc = (
  /* css */
  `
  .app-tile {
    display: inline-grid; place-items: center; flex: none; box-sizing: border-box;
    border-radius: 26%; color: #fff; background-color: var(--tile-color, var(--mfd-accent));
    background-size: cover; background-position: center; background-repeat: no-repeat;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.14);
  }
  .app-tile svg { display: block; }
`
), h$ = (
  /* css */
  `
  :host {
    /* 允许窗口向左/右/下超出桌面边界（不被裁剪），以便大窗口在小桌面仍可完整显示、
       且窗口被拖到边界外时仍可见可点；仅顶部由几何 clamp 约束 */
    position: relative; display: block; overflow: visible; isolation: isolate;
    min-width: 0; min-height: 280px; padding: 0;
    background: var(--mfd-desktop-bg, #0b3b5c);
    border-radius: var(--mfd-desktop-radius, 0);
    --mfd-desktop-taskbar-h: 0px;
  }
  .wallpaper {
    position: absolute; inset: 0; z-index: 0;
    background-color: #0b3b5c; background-position: center; background-size: cover; background-repeat: no-repeat;
  }
  .veil { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: var(--mfd-desktop-veil); }
  .icons {
    position: absolute; inset: 0 0 var(--mfd-desktop-taskbar-h) 0; z-index: 2;
    padding: 10px 8px; overflow: hidden; box-sizing: border-box;
    display: grid; grid-auto-flow: column;
    grid-template-rows: repeat(auto-fill, 92px);
    grid-auto-columns: 88px; gap: 2px;
    align-content: start; align-items: start; justify-content: start;
  }
  :host([compact]) .icons { grid-template-rows: repeat(auto-fill, 78px); grid-auto-columns: 74px; padding: 8px; }
  .windows {
    position: absolute; inset: 0 0 var(--mfd-desktop-taskbar-h) 0; z-index: 3;
    pointer-events: none;
  }
  ::slotted(*) { pointer-events: auto; }
  .taskbar { position: absolute; left: 0; right: 0; bottom: 0; z-index: 4; }
`
);
class u$ extends v {
  constructor() {
    super();
    Xe(this, "_onResize", () => this._syncMetrics());
    this._windows = /* @__PURE__ */ new Set(), this._z = 20, this._spawn = 0, this._active = null, this._taskbarH = 0;
  }
  static get observedAttributes() {
    return ["wallpaper", "veil", "taskbar-height"];
  }
  html() {
    const e = this.getAttribute("wallpaper"), i = this.getAttribute("veil") !== "none";
    return `<style>${x}${h$}</style>
      <div class="wallpaper" part="wallpaper"${e ? ` style="background-image:url('${f(encodeURI(e))}')"` : ""}></div>
      ${i ? '<div class="veil" part="veil"></div>' : ""}
      <div class="icons" part="icons"><slot name="icons"></slot></div>
      <div class="windows" part="windows"><slot></slot></div>
      <div class="taskbar" part="taskbar"><slot name="taskbar"></slot></div>`;
  }
  connectedCallback() {
    super.connectedCallback(), this._surface = this.$(".icons"), this._surface?.addEventListener("pointerdown", (e) => {
      e.target === this._surface && this.clearSelection();
    }), typeof ResizeObserver < "u" && (this._ro = new ResizeObserver(() => this._syncMetrics()), this._ro.observe(this)), this._mo = new MutationObserver(() => this._syncMetrics()), this._mo.observe(this, { childList: !0 }), requestAnimationFrame(() => this._syncMetrics()), window.addEventListener("resize", this._onResize);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._ro?.disconnect(), this._mo?.disconnect(), window.removeEventListener("resize", this._onResize);
  }
  /** 图标层背景点击时取消图标选中 */
  clearSelection() {
    this.querySelectorAll("mfd-desktop-icon[selected]").forEach((e) => e.removeAttribute("selected")), this.emit("mfd-select", { item: null });
  }
  /* --------------------------------------------------------------- 窗口注册 */
  registerWindow(e) {
    !e || this._windows.has(e) || (e._index = this._spawn++, this._windows.add(e), this._emitChange("add", e), this.focusWindow(e));
  }
  unregisterWindow(e) {
    this._windows.delete(e) && (this._active === e && (this._active = null), this._emitChange("remove", e), this._activateTop());
  }
  get windows() {
    return [...this._windows];
  }
  getWindow(e) {
    return e == null ? null : this.windows.find((i) => i.getAttribute("name") === e || i.id === e) || null;
  }
  openWindow(e) {
    const i = this.getWindow(e);
    return i ? (i.open(), i) : null;
  }
  /**
   * 新开窗口的位置：与 Windows 的默认行为一致——
   * 当前没有可见窗口时居中；否则从最上层窗口向右下角层叠，超出边界后回到左上角重新排。
   */
  nextOpenRect(e) {
    const i = this.windowBounds, r = e?._rect || {}, s = e?._minSize?.() || { minW: 200, minH: 140 }, n = Math.max(s.minW, r.w || 620), a = Math.max(s.minH, r.h || 440);
    if (n > i.width || a > i.height) return { x: 0, y: 0, w: n, h: a };
    const d = this.windows.filter((h) => h !== e && !h.hasAttribute("hidden") && !h.hasAttribute("minimized")).sort((h, y) => (Number(y.style.zIndex) || 0) - (Number(h.style.zIndex) || 0));
    let c, l;
    if (!d.length)
      c = (i.width - n) / 2, l = (i.height - a) / 2;
    else {
      const h = d[0]._rect || {}, y = 28;
      if (c = (h.x || 0) + y, l = (h.y || 0) + y, c + n > i.width || l + a > i.height) {
        const g = 14 + d.length % 3 * 12;
        c = g, l = g;
      }
    }
    return {
      x: K(Math.round(c), 0, Math.max(0, i.width - n)),
      y: K(Math.round(l), 0, Math.max(0, i.height - a)),
      w: n,
      h: a
    };
  }
  focusWindow(e) {
    !e || e.hasAttribute("hidden") || e.hasAttribute("minimized") || (this._windows.forEach((i) => {
      const r = i === e;
      i.toggleAttribute("active", r), i._syncChrome?.();
    }), e.style.zIndex = String(++this._z), this._active = e, this._emitChange("focus", e));
  }
  /** 当前窗口最小化 / 关闭后，把焦点交给最上层的剩余窗口 */
  _activateTop(e) {
    const r = this.windows.filter((s) => s !== e && !s.hasAttribute("hidden") && !s.hasAttribute("minimized")).sort((s, n) => (Number(n.style.zIndex) || 0) - (Number(s.style.zIndex) || 0))[0] || null;
    this._windows.forEach((s) => {
      const n = s === r;
      s.toggleAttribute("active", n), s._syncChrome?.();
    }), this._active = r, this._emitChange("focus", r);
  }
  _emitChange(e, i) {
    this.emit("mfd-desktop-change", { type: e, window: i, windows: this.windows });
  }
  /* ------------------------------------------------------------------ 尺寸 */
  get windowBounds() {
    const i = this.$(".windows")?.getBoundingClientRect();
    if (i && i.width > 8 && i.height > 8) return { left: i.left, top: i.top, width: i.width, height: i.height };
    const r = this.getBoundingClientRect();
    return {
      left: r.left,
      top: r.top,
      width: r.width || 800,
      height: Math.max(160, (r.height || 600) - this._taskbarH)
    };
  }
  _syncMetrics() {
    const e = this.querySelector("mfd-taskbar"), i = e ? e.getBoundingClientRect().height : 0, r = this.getNum("taskbar-height", e ? 48 : 0), s = Math.round(i || r || 0);
    s !== this._taskbarH && (this._taskbarH = s, this.style.setProperty("--mfd-desktop-taskbar-h", `${s}px`));
    const n = this.clientWidth > 0 && this.clientWidth < 760;
    n !== this.hasAttribute("compact") && this.toggleAttribute("compact", n), this._windows.forEach((a) => a._clampToBounds?.());
  }
}
m("mfd-desktop", u$);
const p$ = (
  /* css */
  `
  :host { display: block; width: 100%; height: 100%; }
  .icon {
    display: flex; flex-direction: column; align-items: center; gap: 4px;
    width: 100%; height: 100%; padding: 6px 4px 4px; box-sizing: border-box;
    border: 1px solid transparent; border-radius: 4px; cursor: default;
    outline: none; -webkit-user-select: none; user-select: none;
    transition: background-color 120ms var(--mfd-ease-fast), border-color 120ms var(--mfd-ease-fast);
  }
  .icon:hover { background: rgba(255,255,255,0.13); }
  .icon:focus-visible { background: rgba(255,255,255,0.16); border-color: rgba(255,255,255,0.55); }
  :host([selected]) .icon { background: rgba(255,255,255,0.22); border-color: rgba(255,255,255,0.42); }
  .tile-wrap { flex: none; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.28)); }
  .label {
    flex: none; /* 不参与 flex 收缩，保证两行完整高度（否则被压到 1.5 行，省略号被裁） */
    max-width: 100%; font-size: 12px; line-height: 1.3; text-align: center;
    color: var(--mfd-desktop-label); word-break: break-word;
    text-shadow: 0 1px 2px rgba(0,0,0,0.75), 0 0 8px rgba(0,0,0,0.45);
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  :host([compact]) .label { font-size: 11px; }
`
);
class f$ extends v {
  static get observedAttributes() {
    return ["icon", "label", "icon-color", "size", "selected", "for"];
  }
  html() {
    const t = this.getNum("size", 44);
    return `<style>${x}${p$}${gc}</style>
      <div class="icon" part="icon" role="button" tabindex="0" aria-label="${f(this.getAttribute("label") || "")}">
        <span class="tile-wrap">${fc(this.getAttribute("icon"), this.getAttribute("icon-color"), t)}</span>
        <span class="label">${f(this.getAttribute("label") || "")}</span>
      </div>`;
  }
  bind() {
    const t = this.$(".icon");
    t && (t.addEventListener("click", () => this.select()), t.addEventListener("dblclick", () => this.open()), t.addEventListener("keydown", (e) => {
      (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this.open());
    }));
  }
  select() {
    const t = this.closest("mfd-desktop");
    t && t.querySelectorAll("mfd-desktop-icon").forEach((e) => {
      e !== this && e.removeAttribute("selected");
    }), this.setAttribute("selected", ""), this.emit("select", { for: this.getAttribute("for") });
  }
  open() {
    const t = this.getAttribute("for"), e = this.closest("mfd-desktop");
    e && t && e.openWindow(t), this.emit("open", { for: t });
  }
}
m("mfd-desktop-icon", f$);
const g$ = (
  /* css */
  `
  :host { position: absolute; display: block; z-index: 20; min-width: 0; }
  :host([animating]) {
    transition: left 190ms var(--mfd-ease-out), top 190ms var(--mfd-ease-out),
                width 190ms var(--mfd-ease-out), height 190ms var(--mfd-ease-out);
  }
  .win {
    position: absolute; inset: 0; display: flex; flex-direction: column;
    box-sizing: border-box; overflow: hidden;
    background: var(--mfd-window-bg, var(--mfd-dialog-bg));
    border: 1px solid var(--mfd-window-border);
    border-radius: 0;
    box-shadow: var(--mfd-window-shadow);
    transition: opacity 150ms var(--mfd-ease-fast), transform 150ms var(--mfd-ease-fast),
                box-shadow 200ms var(--mfd-ease-fast), visibility 0s linear 0s;
  }
  :host([mica]) .win { background: var(--mfd-window-mica); }
  /* 注意：backdrop-filter 会让元素成为 fixed 子元素的包含块，并配合 overflow:hidden 裁掉浮层。
     所以 Mica 单独用一层兄弟节点实现，不挂在 .win 上，保证窗口内下拉/取色器等浮层正常。 */
  :host([mica]) .mica {
    position: absolute; inset: 0; z-index: -1; pointer-events: none;
    -webkit-backdrop-filter: blur(40px) saturate(1.6);
    backdrop-filter: blur(40px) saturate(1.6);
  }
  /* 默认 Win10 直角；rounded 可选 Win11 圆角 */
  :host([rounded]) .win { border-radius: 8px; }
  :host([active]) .win { box-shadow: var(--mfd-window-shadow-active); }
  /* 最大化时永远铺满，不留圆角 */
  :host([maximized]) .win { border-radius: 0; border-color: transparent; }
  :host([dragging]) .win, :host([resizing]) .win { transition: none; }
  .win.animating {
    transition: box-shadow 200ms var(--mfd-ease-fast);
  }
  :host([opening]) .win { animation: mfd-win-in 200ms var(--mfd-ease-out); }
  :host([closing]) .win { animation: mfd-win-out 150ms ease-in forwards; pointer-events: none; }
  :host([minimized]) .win {
    opacity: 0; transform: scale(0.92) translateY(40px); pointer-events: none;
    visibility: hidden;
    transition: opacity 140ms var(--mfd-ease-fast), transform 200ms var(--mfd-ease-soft), visibility 0s linear 200ms;
  }
  @keyframes mfd-win-in { from { opacity: 0; transform: scale(0.96) translateY(10px); } }
  @keyframes mfd-win-out { to { opacity: 0; transform: scale(0.97) translateY(6px); } }
  .body {
    flex: 1 1 auto; min-height: 0; min-width: 0; position: relative;
    display: flex; flex-direction: column; overflow: hidden;
  }
  ::slotted(*) { min-width: 0; min-height: 0; }
  /* 8 向缩放手柄：贴边内嵌，避免超出桌面被裁掉 */
  .rz { position: absolute; z-index: 6; -webkit-app-region: no-drag; }
  :host([maximized]) .rz { display: none; }
  .rz-n { top: 0; left: 8px; right: 8px; height: 5px; cursor: ns-resize; }
  .rz-s { bottom: 0; left: 8px; right: 8px; height: 5px; cursor: ns-resize; }
  .rz-w { left: 0; top: 8px; bottom: 8px; width: 5px; cursor: ew-resize; }
  .rz-e { right: 0; top: 8px; bottom: 8px; width: 5px; cursor: ew-resize; }
  .rz-nw { top: 0; left: 0; width: 12px; height: 12px; cursor: nwse-resize; }
  .rz-ne { top: 0; right: 0; width: 12px; height: 12px; cursor: nesw-resize; }
  .rz-sw { bottom: 0; left: 0; width: 12px; height: 12px; cursor: nesw-resize; }
  .rz-se { bottom: 0; right: 0; width: 12px; height: 12px; cursor: nwse-resize; }
  @media (prefers-reduced-motion: reduce) {
    :host([animating]) { transition: none; }
    .win { transition: none; animation: none !important; }
  }
`
), m$ = ["n", "s", "e", "w", "ne", "nw", "se", "sw"], Fa = ["x", "y", "width", "height", "min-width", "min-height"], b$ = ["active", "maximized", "minimized", "dragging", "resizing", "opening", "closing"];
let v$ = 20;
class x$ extends v {
  constructor() {
    super();
    /* ---------------------------------------------------------------- 拖动 */
    Xe(this, "_onDragStart", (e) => {
      if (!this.movable) return;
      const i = e.detail || {};
      if (i.button != null && i.button !== 0) return;
      e.stopPropagation?.();
      const r = this._bounds();
      if (this.maximized) {
        const s = i.clientX - r.left;
        this.restore({ silent: !0, animate: !1 }), this._rect.x = K(s - this._rect.w / 2, 0, Math.max(0, r.width - this._rect.w)), this._rect.y = 0, this._applyRect();
      }
      this._drag = { sx: i.clientX, sy: i.clientY, x: this._rect.x, y: this._rect.y }, this.setAttribute("dragging", ""), document.documentElement.style.userSelect = "none", document.addEventListener("pointermove", this._onDragMove), document.addEventListener("pointerup", this._onDragEnd), document.addEventListener("pointercancel", this._onDragEnd);
    });
    Xe(this, "_onDragMove", (e) => {
      if (!this._drag) return;
      const i = this._bounds();
      this._rect.x = this._drag.x + (e.clientX - this._drag.sx), this._rect.y = this._drag.y + (e.clientY - this._drag.sy), this._clampXY(this._rect, i), this._applyRect();
    });
    Xe(this, "_onDragEnd", () => {
      this._drag && (this._endDrag(), this._userAdjusted = !0, this._reflectGeometry(), this.emit("move", { x: this._rect.x, y: this._rect.y }));
    });
    Xe(this, "_onResizeMove", (e) => {
      const i = this._rz;
      if (!i) return;
      const { dir: r, rect: s } = i, n = e.clientX - i.sx, a = e.clientY - i.sy, d = this._bounds(), { minW: c, minH: l } = this._minSize();
      let { x: h, y, w: g, h: w } = s;
      r.includes("e") && (g = Math.max(c, s.w + n)), r.includes("s") && (w = Math.max(l, s.h + a)), r.includes("w") && (g = Math.max(c, s.w - n), h = s.x + s.w - g), r.includes("n") && (w = K(s.h - a, l, s.y + s.h), y = s.y + s.h - w), this._rect = { x: h, y: Math.max(0, y), w: g, h: w }, this._clampXY(this._rect, d), this._applyRect();
    });
    Xe(this, "_onResizeEnd", () => {
      this._rz && (this._endResize(), this._userAdjusted = !0, this._reflectGeometry(), this.emit("resize", { width: this._rect.w, height: this._rect.h }));
    });
    this._rect = null, this._restoreRect = null, this._geoReady = !1;
  }
  static get observedAttributes() {
    return [
      "name",
      "title",
      "icon",
      "icon-color",
      "controls",
      "mica",
      "rounded",
      "resizable",
      "movable",
      "active",
      "maximized",
      "minimized",
      "no-titlebar",
      "reset-on-close",
      ...Fa
    ];
  }
  html() {
    const e = this.hasAttribute("no-titlebar"), i = this.getAttribute("controls") || "min,max,close", r = e ? "" : `<slot name="titlebar">${this._titlebarMarkup(i)}</slot>`, s = this.getAttribute("resizable") === "false" ? "" : m$.map((n) => `<span class="rz rz-${n}" data-dir="${n}"></span>`).join("");
    return `<style>${x}${g$}</style>
      <div class="win" part="window">
        ${this.has("mica") ? '<div class="mica" aria-hidden="true"></div>' : ""}
        ${r}
        <div class="body" part="body"><slot></slot></div>
        ${s}
      </div>`;
  }
  _titlebarMarkup(e) {
    const i = [`controls="${f(e)}"`, "flush"];
    return this.getAttribute("title") && i.push(`title="${f(this.getAttribute("title"))}"`), this.getAttribute("icon") && i.push(`icon="${f(this.getAttribute("icon"))}"`), this.getAttribute("icon-color") && i.push(`icon-color="${f(this.getAttribute("icon-color"))}"`), this.hasAttribute("maximized") && i.push("maximized"), this.hasAttribute("active") || i.push("inactive"), `<mfd-title-bar ${i.join(" ")}></mfd-title-bar>`;
  }
  connectedCallback() {
    super.connectedCallback(), this._wire(), this.desktop?.registerWindow(this), this._initGeometry(), this.desktop || this.activate();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._endDrag(), this._endResize(), this.desktop?.unregisterWindow(this);
  }
  attributeChangedCallback(e, i, r) {
    if (i !== r) {
      if (Fa.includes(e)) {
        !this._reflecting && this._geoReady && this._rect && this._applyRectFromAttrs();
        return;
      }
      if (b$.includes(e)) {
        this._syncChrome();
        return;
      }
      super.attributeChangedCallback(e, i, r);
    }
  }
  get desktop() {
    return this.closest("mfd-desktop");
  }
  get maximized() {
    return this.hasAttribute("maximized");
  }
  get minimized() {
    return this.hasAttribute("minimized");
  }
  get active() {
    return this.hasAttribute("active");
  }
  get movable() {
    return this.getAttribute("movable") !== "false";
  }
  /** 兜底标题栏（未提供 slot="titlebar" 时）或用户自定义标题栏 */
  get titleBar() {
    return this.querySelector("mfd-title-bar") || this.shadowRoot.querySelector("mfd-title-bar");
  }
  bind() {
    this._bindHandles(), this._syncChrome(), this._rect && this._applyRect();
  }
  _bindHandles() {
    this.$$(".rz").forEach((e) => {
      e.__mfdBound || (e.__mfdBound = !0, e.addEventListener("pointerdown", (i) => {
        i.button === 0 && (i.preventDefault(), i.stopPropagation(), this._startResize(i, e.dataset.dir));
      }));
    });
  }
  _wire() {
    this._wired || (this._wired = !0, this.addEventListener("pointerdown", () => this.activate(), !0), this.addEventListener("mfd-titlebar-dragstart", this._onDragStart), this.addEventListener("window-dblclick", (e) => {
      e.stopPropagation(), this.toggleMaximize();
    }), this.addEventListener("window-min", () => this.minimize()), this.addEventListener("window-max", (e) => {
      (e.detail && typeof e.detail.maximized == "boolean" ? e.detail.maximized : !this.maximized) ? this.maximize() : this.restore();
    }), this.addEventListener("window-close", () => this.close()), this.addEventListener("window-help", () => this.emit("help", {})));
  }
  /* ---------------------------------------------------------------- 几何 */
  /** 读取尺寸属性：支持 px 数字，也支持相对窗口区的百分比（缩放适配） */
  _measure(e, i, r) {
    const s = this.getAttribute(e);
    if (s == null) return i;
    const n = parseFloat(s);
    return Number.isFinite(n) ? String(s).trim().endsWith("%") ? n / 100 * r : n : i;
  }
  /** 窗口最小尺寸：默认 360×240，可用 min-width / min-height 覆盖；防止缩过小导致内部 UI 变形 */
  _minSize() {
    return {
      minW: Math.max(200, this.getNum("min-width", 360)),
      minH: Math.max(140, this.getNum("min-height", 240))
    };
  }
  _initGeometry() {
    if (this._geoReady) return;
    const e = this._bounds(), { minW: i, minH: r } = this._minSize(), s = Math.max(i, this._measure("width", 620, e.width)), n = Math.max(r, this._measure("height", 440, e.height));
    if (e.width < 40) {
      this._rect = { x: 16, y: 16, w: s, h: n }, this._applyRect(), requestAnimationFrame(() => this._initGeometry());
      return;
    }
    const a = this._index || 0, d = this.getAttribute("open-position") || "center", c = this.hasAttribute("x"), l = this.hasAttribute("y"), h = this._centerPos(e, s, n);
    let y = c ? this._measure("x", 0, e.width) : d === "center" ? h.x : 40 + a * 30, g = l ? this._measure("y", 0, e.height) : d === "center" ? h.y : 32 + a * 26;
    this._pctSpec = {
      x: this.getAttribute("x"),
      y: this.getAttribute("y"),
      width: this.getAttribute("width"),
      height: this.getAttribute("height")
    }, this._rect = { x: y, y: g, w: s, h: n }, this._clampXY(this._rect, e), this._geoReady = !0, this._applyRect();
  }
  /** 按声明规格相对当前窗口区重新计算几何（百分比按窗口区缩放，px 保持既定尺寸不缩小） */
  _layoutFromSpec(e) {
    const i = this._pctSpec;
    if (!i || i.x == null && i.y == null && i.width == null && i.height == null) return !1;
    const { minW: r, minH: s } = this._minSize(), n = Math.max(r, this._measure("width", this._rect.w, e.width)), a = Math.max(s, this._measure("height", this._rect.h, e.height));
    let d = this._measure("x", this._rect.x, e.width), c = this._measure("y", this._rect.y, e.height);
    const l = this.getAttribute("open-position") || "center", h = this._centerPos(e, n, a);
    return i.x == null && l === "center" && (d = h.x), i.y == null && l === "center" && (c = h.y), this._rect = { x: d, y: c, w: n, h: a }, this._clampXY(this._rect, e), !0;
  }
  _bounds() {
    const e = this.desktop;
    if (e) return e.windowBounds;
    const r = this.parentElement?.getBoundingClientRect();
    return { left: r?.left || 0, top: r?.top || 0, width: r?.width || 800, height: r?.height || 600 };
  }
  _applyRect(e = !1) {
    this._rect && (e && (this.setAttribute("animating", ""), clearTimeout(this._animTimer), this._animTimer = setTimeout(() => this.removeAttribute("animating"), 240)), this.style.left = `${Math.round(this._rect.x)}px`, this.style.top = `${Math.round(this._rect.y)}px`, this.style.width = `${Math.round(this._rect.w)}px`, this.style.height = `${Math.round(this._rect.h)}px`);
  }
  _applyRectFromAttrs() {
    const e = this._rect;
    if (!e) return;
    const i = this._bounds();
    this.hasAttribute("x") && (e.x = this._measure("x", e.x, i.width)), this.hasAttribute("y") && (e.y = this._measure("y", e.y, i.height)), this.hasAttribute("width") && (e.w = this._measure("width", e.w, i.width)), this.hasAttribute("height") && (e.h = this._measure("height", e.h, i.height)), this._clampRect(), this._applyRect();
  }
  /**
   * 几何收敛：尺寸不小于 minSize；位置上只有顶部不允许越界，
   * 左/右/下均允许窗口超出桌面（各方向保留一小块可抓取区以便还能选中/拖回）。
   */
  _clampXY(e, i) {
    const r = Math.min(e.w, 100), s = Math.min(e.h, 48), n = r - e.w, a = Math.max(n, i.width - r);
    e.x = K(e.x, n, a), e.y = K(e.y, 0, Math.max(0, i.height - s));
  }
  /** 居中落点：窗口超出桌面尺寸时一律回桌面左上角 (0,0)，保证标题栏可见可拖 */
  _centerPos(e, i, r) {
    return i > e.width || r > e.height ? { x: 0, y: 0 } : { x: (e.width - i) / 2, y: (e.height - r) / 2 };
  }
  _clampRect() {
    const e = this._bounds(), i = this._rect, { minW: r, minH: s } = this._minSize();
    i.w = Math.max(r, i.w), i.h = Math.max(s, i.h), this._clampXY(i, e);
  }
  /** 桌面尺寸变化时由 mfd-desktop 调用 */
  _clampToBounds() {
    if (!this._geoReady || !this._rect) {
      this._initGeometry();
      return;
    }
    if (this.maximized) {
      this._fillBounds(!1);
      return;
    }
    if (!this._userAdjusted && this._layoutFromSpec(this._bounds())) {
      this._applyRect();
      return;
    }
    this._clampRect(), this._applyRect();
  }
  _fillBounds(e = !0) {
    const i = this._bounds();
    this._rect = { x: 0, y: 0, w: i.width, h: i.height }, this._applyRect(e);
  }
  _reflectGeometry() {
    if (!this._rect) return;
    const e = { ...this._rect };
    this._reflecting = !0, this.setAttribute("x", String(Math.round(e.x))), this.setAttribute("y", String(Math.round(e.y))), this.setAttribute("width", String(Math.round(e.w))), this.setAttribute("height", String(Math.round(e.h))), this._reflecting = !1;
  }
  _endDrag() {
    this._drag = null, document.documentElement.style.userSelect = "", document.removeEventListener("pointermove", this._onDragMove), document.removeEventListener("pointerup", this._onDragEnd), document.removeEventListener("pointercancel", this._onDragEnd), this.removeAttribute("dragging");
  }
  /* ---------------------------------------------------------------- 缩放 */
  _startResize(e, i) {
    !i || !this._rect || (this._rz = { dir: i, sx: e.clientX, sy: e.clientY, rect: { ...this._rect } }, this.setAttribute("resizing", ""), document.documentElement.style.userSelect = "none", document.addEventListener("pointermove", this._onResizeMove), document.addEventListener("pointerup", this._onResizeEnd), document.addEventListener("pointercancel", this._onResizeEnd));
  }
  _endResize() {
    this._rz = null, document.documentElement.style.userSelect = "", document.removeEventListener("pointermove", this._onResizeMove), document.removeEventListener("pointerup", this._onResizeEnd), document.removeEventListener("pointercancel", this._onResizeEnd), this.removeAttribute("resizing");
  }
  /* -------------------------------------------------------------- 窗口状态 */
  activate() {
    if (!(this.hasAttribute("hidden") || this.minimized)) {
      if (this.desktop) return this.desktop.focusWindow(this);
      this.setAttribute("active", ""), this.style.zIndex = String(++v$), this._syncChrome();
    }
  }
  /** 新开窗口时按 open-position 决定落点（默认 center，避免左上角层叠挡住桌面图标） */
  _applyOpenPosition() {
    const e = this.getAttribute("open-position") || "center";
    if (e === "keep") return;
    const i = this._bounds(), { minW: r, minH: s } = this._minSize(), n = this._rect || {}, a = Math.max(r, n.w || 620), d = Math.max(s, n.h || 440), c = this._centerPos(i, a, d);
    let l, h;
    if (e === "center")
      l = c.x, h = c.y;
    else {
      const y = this.desktop?.nextOpenRect(this);
      l = y ? y.x : c.x, h = y ? y.y : c.y;
    }
    this._rect = { x: Math.round(l), y: Math.round(h), w: a, h: d }, this._clampXY(this._rect, i), this._userAdjusted = !0, this._applyRect();
  }
  open() {
    const e = this.hasAttribute("hidden"), i = this.hasAttribute("minimized");
    clearTimeout(this._closeTimer), this.removeAttribute("hidden"), this.removeAttribute("minimized"), this.removeAttribute("closing"), e && !i && this._applyOpenPosition(), (e || i) && (this.setAttribute("opening", ""), clearTimeout(this._openTimer), this._openTimer = setTimeout(() => this.removeAttribute("opening"), 220)), this.activate(), this._syncChrome(), e && this.desktop?._emitChange("open", this), this.emit("open", {});
  }
  close() {
    this.hasAttribute("hidden") || (this.setAttribute("closing", ""), clearTimeout(this._closeTimer), this._closeTimer = setTimeout(() => {
      this.setAttribute("hidden", ""), this.removeAttribute("closing"), this.desktop?._emitChange("close", this), this.desktop?._activateTop(this), this.has("reset-on-close") && this.emit("mfd-reset", { name: this.getAttribute("name") });
    }, 150), this.emit("close", {}));
  }
  minimize() {
    this.hasAttribute("hidden") || this.hasAttribute("minimized") || (this.setAttribute("minimized", ""), this.desktop?._emitChange("minimize", this), this.desktop?._activateTop(this), this.emit("minimize", {}));
  }
  maximize() {
    this.maximized || (this._restoreRect = { ...this._rect }, this.setAttribute("maximized", ""), this._fillBounds(!0), this._syncChrome(), this.desktop?._emitChange("maximize", this), this.emit("maximize", {}));
  }
  restore(e = {}) {
    this.maximized && (this.removeAttribute("maximized"), this._restoreRect && (this._rect = { ...this._restoreRect }, this._clampRect(), this._applyRect(e.animate !== !1)), this._syncChrome(), e.silent || (this.desktop?._emitChange("restore", this), this.emit("restore", {})));
  }
  toggleMaximize() {
    this.maximized ? this.restore() : this.maximize();
  }
  /**
   * 重置窗口：退出最大化/最小化，把位置移回桌面左上角、尺寸回到声明的初始规格，
   * 避免窗口被拖到桌面外（右/下越界后只露一小块）而无法选中。
   * 任务栏右键菜单的「重置」调用它。
   */
  reset() {
    this.removeAttribute("maximized"), this.removeAttribute("minimized"), this._restoreRect = null;
    const e = this._bounds(), { minW: i, minH: r } = this._minSize(), s = Math.max(i, this._measure("width", this._rect?.w || 620, e.width)), n = Math.max(r, this._measure("height", this._rect?.h || 440, e.height));
    this._rect = { x: 16, y: 16, w: s, h: n }, this._pctSpec = null, this._userAdjusted = !0, this._applyRect(!0), this.hasAttribute("hidden") && this.open(), this.activate(), this._syncChrome(), this.desktop?._emitChange("reset", this), this.emit("reset", { x: this._rect.x, y: this._rect.y, w: s, h: n });
  }
  /** 任务栏点击：显示 / 最小化 / 置前 */
  toggle() {
    if (this.hasAttribute("hidden") || this.minimized) return this.open();
    if (this.hasAttribute("active")) return this.minimize();
    this.activate();
  }
  _syncChrome() {
    const e = this.titleBar;
    e && (this.hasAttribute("active") ? e.removeAttribute("inactive") : e.setAttribute("inactive", ""), this.maximized ? e.setAttribute("maximized", "") : e.removeAttribute("maximized"));
  }
}
m("mfd-window", x$);
const y$ = (
  /* css */
  `
  :host {
    display: block; position: relative; height: 48px; box-sizing: border-box;
    background: var(--mfd-taskbar-bg);
    border-top: 1px solid var(--mfd-taskbar-border);
    -webkit-backdrop-filter: blur(30px) saturate(1.6);
    backdrop-filter: blur(30px) saturate(1.6);
    -webkit-user-select: none; user-select: none;
  }
  .bar { display: flex; align-items: center; height: 100%; gap: 6px; padding: 0 8px; box-sizing: border-box; }
  .left, .right { display: flex; align-items: center; gap: 4px; flex: none; }
  .items { flex: 1 1 auto; min-width: 0; display: flex; align-items: center; justify-content: center; gap: 4px; overflow: hidden; }
  .items-inner { display: flex; align-items: center; gap: 4px; min-width: 0; overflow: hidden; }
  .item, .start {
    position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    height: 40px; min-width: 40px; padding: 0 7px; box-sizing: border-box;
    border: 1px solid transparent; border-radius: 4px; cursor: default; flex: none;
    color: var(--mfd-text);
    transition: background-color 120ms var(--mfd-ease-fast);
  }
  .item:hover, .start:hover { background: var(--mfd-taskbar-hover); }
  .item:active, .start:active { background: var(--mfd-press-color); }
  .item:focus-visible, .start:focus-visible { outline: 2px solid var(--mfd-accent); outline-offset: -2px; }
  .start { min-width: 42px; }
  .start svg { display: block; }
  .item .label { font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 120px; }
  .ind {
    position: absolute; left: 50%; bottom: 3px; width: 6px; height: 3px; border-radius: 2px;
    background: var(--mfd-text-tertiary); transform: translateX(-50%);
    transition: width 160ms var(--mfd-ease-fast), background-color 160ms var(--mfd-ease-fast);
  }
  .item.active .ind { width: 16px; background: var(--mfd-accent); }
  .item.minimized .ind { width: 6px; opacity: .55; }
  .clock {
    display: flex; flex-direction: column; align-items: flex-end; justify-content: center;
    height: 40px; padding: 0 10px; border-radius: 4px; line-height: 1.2; cursor: default;
    font-size: 12px; color: var(--mfd-text);
  }
  .clock:hover { background: var(--mfd-taskbar-hover); }
  :host([compact]) .clock .date { display: none; }
  :host([compact]) .item { min-width: 36px; padding: 0 4px; }
  /* 任务栏窗口按钮右键菜单 */
  .ctx-menu {
    position: absolute; left: 0; bottom: calc(100% + 6px); z-index: 60;
    min-width: 172px; padding: 4px; box-sizing: border-box;
    background: var(--mfd-flyout-bg); border: 1px solid var(--mfd-border);
    border-radius: 8px; box-shadow: var(--mfd-shadow-flyout);
  }
  .ctx-menu[hidden] { display: none; }
  .ctx-item {
    display: flex; align-items: center; gap: 10px; width: 100%; height: 34px;
    padding: 0 10px; box-sizing: border-box; border: 0; border-radius: 5px;
    background: transparent; color: var(--mfd-text); cursor: pointer; font-size: 13px; text-align: left;
  }
  .ctx-item:hover { background: var(--mfd-hover-color); }
  .ctx-item.danger { color: var(--mfd-error-fg, #c42b1c); }
  .ctx-item svg { display: block; flex: none; }
`
);
class $$ extends v {
  static get observedAttributes() {
    return ["start", "clock", "labels", "height"];
  }
  constructor() {
    super(), this._timer = null;
  }
  html() {
    const t = this.getAttribute("height");
    return t && (this.style.height = t), `<style>${x}${y$}${gc}</style>
      <div class="bar" part="bar">
        <div class="left"><slot name="start"></slot></div>
        <div class="items">
          ${this.hasAttribute("start") ? `<button class="start" part="start" data-start aria-label="开始">${fy(20)}</button>` : ""}
          <div class="items-inner" data-items></div>
        </div>
        <div class="right">
          <slot name="tray"></slot>
          ${this.hasAttribute("clock") ? '<div class="clock" part="clock"><span class="time" data-time></span><span class="date" data-date></span></div>' : ""}
        </div>
      </div>
      <div class="ctx-menu" data-ctx hidden part="context-menu">
        <button class="ctx-item" data-act="maximize">${_("maximize", 16)}<span>最大化 / 还原</span></button>
        <button class="ctx-item" data-act="reset">${_("refresh", 16)}<span>重置位置</span></button>
        <button class="ctx-item danger" data-act="close">${_("close", 16)}<span>关闭</span></button>
      </div>`;
  }
  connectedCallback() {
    super.connectedCallback(), this._desktop = this.closest("mfd-desktop"), this._onDesktopChange = () => this._renderItems(), this._desktop?.addEventListener("mfd-desktop-change", this._onDesktopChange), typeof ResizeObserver < "u" && (this._ro = new ResizeObserver(() => this.toggleAttribute("compact", this.clientWidth < 560)), this._ro.observe(this)), requestAnimationFrame(() => this._renderItems());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._desktop?.removeEventListener("mfd-desktop-change", this._onDesktopChange), this._ro?.disconnect(), clearInterval(this._timer), document.removeEventListener("pointerdown", this._onDocPointer), document.removeEventListener("keydown", this._onCtxKey);
  }
  bind() {
    this.$("[data-start]")?.addEventListener("click", () => this.emit("mfd-start", {}));
    const t = this.$("[data-items]");
    t?.addEventListener("click", (i) => {
      const r = i.target.closest(".item");
      if (!r) return;
      const s = this._desktop?.getWindow(r.dataset.win);
      s && s.toggle();
    }), t?.addEventListener("contextmenu", (i) => {
      const r = i.target.closest(".item");
      if (!r) return;
      i.preventDefault();
      const s = this._desktop?.getWindow(r.dataset.win);
      if (!s) return;
      this._ctxWin = s;
      const n = this.$("[data-ctx]"), a = r.getBoundingClientRect();
      n.hidden = !1, n.style.left = `${Math.max(4, Math.min(a.left - this.getBoundingClientRect().left, this.clientWidth - 180))}px`;
    });
    const e = this.$("[data-ctx]");
    e?.addEventListener("click", (i) => {
      const r = i.target.closest("[data-act]");
      if (!r || !this._ctxWin) return;
      const s = this._ctxWin, n = r.dataset.act;
      n === "maximize" ? s.toggleMaximize() : n === "reset" ? s.reset() : n === "close" && s.close(), e.hidden = !0, this._ctxWin = null;
    }), this._onDocPointer = (i) => {
      this._ctxWin && !i.composedPath().includes(e) && (e.hidden = !0, this._ctxWin = null);
    }, this._onCtxKey = (i) => {
      i.key === "Escape" && this._ctxWin && (e.hidden = !0, this._ctxWin = null);
    }, document.addEventListener("pointerdown", this._onDocPointer), document.addEventListener("keydown", this._onCtxKey), this._renderItems(), this._tickClock(), this.hasAttribute("clock") && !this._timer && (this._timer = setInterval(() => this._tickClock(), 2e4));
  }
  _tickClock() {
    const t = /* @__PURE__ */ new Date(), e = this.$("[data-time]"), i = this.$("[data-date]");
    e && (e.textContent = `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`), i && (i.textContent = `${t.getFullYear()}/${t.getMonth() + 1}/${t.getDate()}`);
  }
  _renderItems() {
    const t = this.$("[data-items]");
    if (!t) return;
    const e = this._desktop ? this._desktop.windows.filter((i) => !i.hasAttribute("hidden")) : [];
    t.innerHTML = e.map((i) => {
      const r = i.getAttribute("name") || i.id || "", n = ["item", i.hasAttribute("active") && !i.hasAttribute("minimized") ? "active" : "", i.hasAttribute("minimized") ? "minimized" : ""].filter(Boolean).join(" "), a = i.getAttribute("title") || "";
      return `<button class="${n}" data-win="${f(r)}" title="${f(a)}" aria-label="${f(a)}">
        ${fc(i.getAttribute("icon"), i.getAttribute("icon-color"), 26)}
        ${this.hasAttribute("labels") ? `<span class="label">${f(a)}</span>` : ""}
        <span class="ind"></span>
      </button>`;
    }).join("");
  }
}
m("mfd-taskbar", $$);
const k$ = (
  /* css */
  `
  :host { display: block; height: 100%; min-height: 0; }
  .fg { display: flex; flex-direction: column; height: 100%; min-height: 0; }
  .fg-head { flex: none; }
  .fg-head .title { margin: 0 0 10px; font-size: 16px; font-weight: 600; }
  .fg-host { position: relative; flex: 1; min-height: 0; }
  .fg-scroll { width: 100%; height: 100%; overflow: auto; }
  /* auto-fill + 1fr：列数随容器增减，同一行内每列严格等宽并铺满整行 */
  .fg-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(var(--fg-min-col, 178px), 1fr));
    gap: var(--fg-gap, 10px); align-content: start; padding-right: 4px;
  }
  :host([columns]) .fg-grid { grid-template-columns: repeat(var(--fg-cols, 3), minmax(0, 1fr)); }
  :host([no-scroll]) .fg-host { overflow: visible; }
  :host([no-scroll]) .fg-scroll { overflow: visible; }
  .fg-foot { flex: none; }
  :host([no-scroll]) .fg-scroll { height: auto; }
`
);
class w$ extends v {
  static get observedAttributes() {
    return ["title", "min-col-width", "gap", "columns"];
  }
  html() {
    const t = this.getAttribute("title"), e = this.getAttribute("min-col-width") || "178px", i = this.getAttribute("gap") || "10px", r = this.getAttribute("columns") || "", s = `<div class="fg-head" part="header">
      ${t ? `<h3 class="title">${f(t)}</h3>` : ""}<slot name="header"></slot>
    </div>`, n = `--fg-min-col:${f(e)};--fg-gap:${f(i)};${r ? `--fg-cols:${f(r)}` : ""}`;
    return `<style>${x}${k$}</style>
      <div class="fg" part="grid-container">
        ${s}
        <div class="fg-host"><div class="fg-scroll" part="scroll">
          <div class="fg-grid" part="grid" style="${n}"><slot></slot></div>
        </div></div>
        <div class="fg-foot" part="footer"><slot name="footer"></slot></div>
      </div>`;
  }
  bind() {
    this._autoScrollbar?.detach(), this.has("no-scroll") || (this._autoScrollbar = Jt(this.$(".fg-scroll"), this.$(".fg-host"), { vertical: !0, horizontal: !1 }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
m("mfd-flow-grid", w$);
const S$ = (
  /* css */
  `
  :host { display: block; width: 100%; }
  .tile {
    display: flex; align-items: center; gap: 10px; box-sizing: border-box;
    min-height: 58px; padding: 10px 11px;
    border: 1px solid var(--mfd-border); border-radius: var(--mfd-tile-radius, 4px);
    background: var(--mfd-card-bg); user-select: none;
    transition: background-color 120ms var(--mfd-ease-fast), border-color 120ms var(--mfd-ease-fast);
  }
  :host([clickable]) .tile { cursor: pointer; }
  :host([clickable]) .tile:hover { background: var(--mfd-hover-color); border-color: var(--mfd-border-strong); }
  :host([clickable]) .tile:active { background: var(--mfd-press-color); }
  :host([selected]) .tile { border-color: var(--mfd-accent); }
  :host([disabled]) .tile { opacity: .45; pointer-events: none; }
  .icon { width: 24px; height: 24px; flex: none; display: inline-flex; align-items: center; justify-content: center; color: var(--mfd-text); }
  .icon svg { width: 20px; height: 20px; }
  .info { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .title { font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .subtitle { font-size: 11px; color: var(--mfd-text-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .chev { flex: none; display: inline-flex; color: var(--mfd-text-tertiary); }
  :host(:not([chevron])) .chev { display: none; }
`
);
class _$ extends v {
  static get observedAttributes() {
    return ["icon", "icon-color", "title", "subtitle", "selected", "disabled", "chevron", "href", "target"];
  }
  html() {
    const t = this.getAttribute("icon"), e = this.getAttribute("icon-color"), i = this.getAttribute("title") || "", r = this.getAttribute("subtitle") || "", s = t ? `<span class="icon"${e ? ` style="color:${f(e)}"` : ""}>${_(t, 20)}</span>` : "";
    return `<style>${x}${S$}</style>
      <div class="tile" part="tile" role="button" tabindex="0">
        ${s}
        <span class="info">
          <span class="title" part="title">${f(i)}</span>
          ${r ? `<span class="subtitle" part="subtitle">${f(r)}</span>` : ""}
          <slot></slot>
        </span>
        <span class="chev" part="chevron">${_("chevronRight", 14)}</span>
      </div>`;
  }
  bind() {
    const t = this.$(".tile");
    if (!t) return;
    const e = (i) => {
      if (this.has("disabled")) return;
      const r = this.getAttribute("href");
      r && window.open(r, this.getAttribute("target") || "_blank", "noopener,noreferrer"), this.emit("mfd-click", { originalEvent: i, value: this.getAttribute("value"), href: r });
    };
    t.addEventListener("click", e), t.addEventListener("keydown", (i) => {
      (i.key === "Enter" || i.key === " ") && (i.preventDefault(), e(i));
    });
  }
}
m("mfd-tile", _$);
const A$ = (
  /* css */
  `
  :host { display: block; }
  .banner {
    position: relative; box-sizing: border-box; overflow: hidden;
    height: var(--mfd-banner-height, 180px); border-radius: var(--mfd-banner-radius, 8px);
    padding: 24px 30px; display: flex; align-items: center; justify-content: space-between; gap: 16px;
    color: var(--mfd-banner-fg, #fff);
    background: var(--mfd-banner-bg, linear-gradient(120deg, #14213d 0%, #264d7a 52%, #3f7bb5 100%));
  }
  .text { min-width: 0; }
  .kicker { font-size: 13px; opacity: .88; }
  .title { margin: 5px 0 7px; font-size: 30px; font-weight: 600; letter-spacing: -.5px; }
  .subtitle { margin: 0; font-size: 13px; opacity: .9; }
  .watermark { align-self: flex-end; font-size: 11px; opacity: .7; white-space: nowrap; }
  .slot { min-width: 0; }
`
);
class C$ extends v {
  static get observedAttributes() {
    return ["kicker", "title", "subtitle", "watermark"];
  }
  html() {
    const t = this.getAttribute("kicker"), e = this.getAttribute("title") || "", i = this.getAttribute("subtitle"), r = this.getAttribute("watermark");
    return `<style>${x}${A$}</style>
      <div class="banner" part="banner">
        <div class="text">
          ${t ? `<div class="kicker" part="kicker">${f(t)}</div>` : ""}
          <div class="title" part="title">${f(e)}</div>
          ${i ? `<div class="subtitle" part="subtitle">${f(i)}</div>` : ""}
          <slot></slot>
        </div>
        ${r ? `<div class="watermark" part="watermark">${f(r)}</div>` : ""}
      </div>`;
  }
}
m("mfd-banner", C$);
const z$ = (
  /* css */
  `
  :host { display: block; }
  .kv { display: flex; gap: 6px; align-items: baseline; font-size: 12px; line-height: 1.75; }
  .label { color: var(--mfd-text-tertiary); flex: none; }
  .value { color: var(--mfd-text-secondary); min-width: 0; overflow: hidden; text-overflow: ellipsis; }
`
);
class B$ extends v {
  static get observedAttributes() {
    return ["label", "value"];
  }
  html() {
    const t = this.getAttribute("label") || "", e = this.getAttribute("value") || "";
    return `<style>${x}${z$}</style>
      <div class="kv" part="row">
        ${t ? `<span class="label" part="label">${f(t)}</span>` : ""}
        <span class="value" part="value">${f(e)}<slot></slot></span>
      </div>`;
  }
}
m("mfd-key-value", B$);
const E$ = (
  /* css */
  `
  :host { display: block; height: 100%; min-height: 0;
          background: var(--mfd-console-bg, #0c0c0c); color: var(--mfd-console-fg, #d4d4d4);
          font-family: var(--mfd-console-font, Consolas, 'Courier New', monospace); font-size: 13px; line-height: 1.55; }
  .host { position: relative; width: 100%; height: 100%; }
  .scroll { width: 100%; height: 100%; overflow: auto; padding: 10px 14px; box-sizing: border-box; }
  .line { white-space: pre-wrap; word-break: break-word; min-height: 1.55em; }
  .dim { color: var(--mfd-console-dim, #858585); }
  .info { color: var(--mfd-console-fg, #d4d4d4); }
  .cmd { color: #fff; }
  .success { color: #4ec9b0; }
  .warn { color: #dcdcaa; }
  .error { color: #f48771; }
  .accent { color: var(--mfd-console-accent, #4fc1ff); }
  .cursor { display: inline-block; width: 7px; height: 14px; background: #d4d4d4; vertical-align: text-bottom;
            animation: mfd-console-blink 1.1s step-end infinite; }
  @keyframes mfd-console-blink { 50% { opacity: 0; } }
  :host(:not([cursor])) .cursor { display: none; }
`
);
class N$ extends v {
  static get observedAttributes() {
    return ["cursor", "prompt"];
  }
  constructor() {
    super(), this.lines = [];
  }
  setLines(t) {
    this.lines = Array.isArray(t) ? t : [], this._rendered && this.update();
  }
  appendLine(t) {
    this.lines.push(typeof t == "string" ? { text: t } : t), this._rendered && this.update();
  }
  clear() {
    this.lines = [], this._rendered && this.update();
  }
  _lineHtml(t) {
    const e = String(t.text ?? "");
    return `<div class="line ${["dim", "info", "cmd", "success", "warn", "error", "accent"].includes(t.level) ? t.level : "info"}">${f(e).replace(/</g, "&lt;")}</div>`;
  }
  _scrollBottom() {
    const t = this.$(".scroll");
    t && (t.scrollTop = t.scrollHeight), this._autoScrollbar?.update();
  }
  html() {
    const t = this.lines.map((r) => this._lineHtml(r)).join(""), e = f(this.getAttribute("prompt") || ""), i = `<div class="line cmd prompt-line">${e}${e ? " " : ""}<span class="cursor"></span></div>`;
    return `<style>${x}${E$}</style>
      <div class="host"><div class="scroll" part="scroll"><div class="body" part="body">${t}${i}</div></div></div>`;
  }
  bind() {
    this._autoScrollbar?.detach(), this._autoScrollbar = Jt(this.$(".scroll"), this.$(".host"), { vertical: !0, horizontal: !0 }), requestAnimationFrame(() => this._scrollBottom());
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._autoScrollbar?.detach(), this._autoScrollbar = null;
  }
}
m("mfd-console", N$);
const M$ = (
  /* css */
  `
  :host { display: block; }
  .steps { display: flex; align-items: flex-start; width: 100%; }
  :host([direction="vertical"]) .steps { flex-direction: column; }
  .step { position: relative; display: flex; align-items: center; gap: 8px; flex: 1 1 0; min-width: 0;
          color: var(--mfd-text-secondary); cursor: default; }
  :host([direction="vertical"]) .step { flex: none; width: 100%; padding-bottom: 20px; }
  .step:last-child { flex: 0 0 auto; }
  :host([clickable]) .step { cursor: pointer; }
  .dot { flex: none; position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center;
         width: 22px; height: 22px; border-radius: 50%; font-size: 11px;
         background: var(--mfd-surface); border: 1.5px solid var(--mfd-border-strong); color: var(--mfd-text-tertiary); }
  .step.done .dot { background: var(--mfd-accent); border-color: var(--mfd-accent); color: #fff; }
  .step.active .dot { background: var(--mfd-accent); border-color: var(--mfd-accent); color: #fff;
                      box-shadow: 0 0 0 3px rgba(0,120,212,.16); }
  .step:not(:last-child)::after { content: ''; position: absolute; top: 10px; left: 26px; right: 6px; height: 1.5px;
                                  background: var(--mfd-border); }
  .step.done:not(:last-child)::after { background: var(--mfd-accent); }
  :host([direction="vertical"]) .step:not(:last-child)::after { top: 22px; left: 10px; right: auto; bottom: 0;
                                  width: 1.5px; height: auto; }
  .texts { display: flex; flex-direction: column; min-width: 0; line-height: 1.3; }
  .label { font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .step.active .label { color: var(--mfd-accent); font-weight: 600; }
  .desc { font-size: 11px; color: var(--mfd-text-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  /* label-below：文字放到数字圆圈正下方，避免横排时文字与连接横线重叠 */
  :host([label-below]) .step { flex-direction: column; gap: 6px; justify-content: flex-start; text-align: center; }
  /* label-below 下所有步骤等宽：否则 last-child 的 flex:0 0 auto 会让末段横线越界、末两间距变短 */
  :host([label-below]) .step:last-child { flex: 1 1 0; }
  :host([label-below]) .texts { align-items: center; width: 100%; }
  :host([label-below]) .label, :host([label-below]) .desc { max-width: 100%; }
  :host([label-below]) .step:not(:last-child)::after { top: 10px; left: calc(50% + 15px); right: calc(-50% + 15px); }
`
);
class I$ extends v {
  static get observedAttributes() {
    return ["value", "direction", "clickable", "label-below"];
  }
  constructor() {
    super(), this.items = [];
  }
  setItems(t) {
    this.items = Array.isArray(t) ? t : [], this._rendered && this.update();
  }
  get value() {
    return this.getNum("value", 0);
  }
  set value(t) {
    this.setAttribute("value", String(t));
  }
  html() {
    const t = this.value, e = this.items.map((i, r) => {
      const s = typeof i == "string" ? i : i.label ?? "", n = typeof i == "string" ? "" : i.desc ?? "", a = r < t ? "done" : r === t ? "active" : "", d = r < t ? _("check", 12) : f(String(r + 1));
      return `<div class="step ${a}" data-index="${r}" title="${f(String(s))}">
        <span class="dot">${d}</span>
        <span class="texts"><span class="label">${f(String(s))}</span>${n ? `<span class="desc">${f(String(n))}</span>` : ""}</span>
      </div>`;
    }).join("");
    return `<style>${x}${M$}</style><div class="steps" part="steps">${e}</div>`;
  }
  bind() {
    this.has("clickable") && this.$$(".step").forEach((t) => t.addEventListener("click", () => {
      const e = Number(t.dataset.index);
      this.value = e, this.emit("change", { value: e, label: this.items[e]?.label ?? this.items[e] });
    }));
  }
}
m("mfd-steps", I$);
const P$ = (
  /* css */
  `
  :host { display: block; }
  .zone { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
          min-height: 150px; padding: 22px; box-sizing: border-box; text-align: center;
          border: 2px dashed var(--mfd-border-strong); border-radius: 8px;
          background: var(--mfd-bg); transition: border-color 120ms, background-color 120ms; }
  :host([dragover]) .zone { border-color: var(--mfd-accent); background: rgba(0,120,212,.06); }
  .glyph { display: inline-flex; color: var(--mfd-text-tertiary); }
  .title { font-size: 13px; color: var(--mfd-text); }
  .subtitle { font-size: 12px; color: var(--mfd-text-tertiary); }
  .actions { display: flex; gap: 14px; margin-top: 4px; }
  .actions:empty { display: none; }
`
);
class T$ extends v {
  static get observedAttributes() {
    return ["title", "subtitle", "icon"];
  }
  html() {
    const t = f(this.getAttribute("title") || "拖拽文件到这里"), e = f(this.getAttribute("subtitle") || ""), i = this.getAttribute("icon") || "upload";
    return `<style>${x}${P$}</style>
      <div class="zone" part="zone">
        <span class="glyph">${_(i, 30)}</span>
        <span class="title">${t}</span>
        ${e ? `<span class="subtitle">${e}</span>` : ""}
        <div class="actions"><slot name="actions"></slot></div>
      </div>`;
  }
  bind() {
    const t = this.$(".zone");
    t.addEventListener("click", (e) => {
      e.target.closest(".actions") || this.emit("mfd-click", {});
    }), t.addEventListener("dragover", (e) => {
      e.preventDefault(), this.setAttribute("dragover", "");
    }), t.addEventListener("dragleave", (e) => {
      t.contains(e.relatedTarget) || this.removeAttribute("dragover");
    }), t.addEventListener("drop", (e) => {
      e.preventDefault(), this.removeAttribute("dragover"), this.emit("mfd-drop", { files: Array.from(e.dataTransfer?.files || []) });
    });
  }
}
m("mfd-dropzone", T$);
const L$ = (
  /* css */
  `
  :host { display: block; }
  .row {
    display: flex; align-items: center; gap: 12px; min-height: 56px;
    padding: 12px 16px; border-bottom: 1px solid var(--mfd-border);
  }
  :host(:last-child) .row { border-bottom-color: transparent; }
  :host([no-divider]) .row { border-bottom-color: transparent; }
  .lead { display: inline-flex; flex: none; color: var(--mfd-text-secondary); }
  .lead svg { width: 18px; height: 18px; }
  .info { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .title { font-size: 13px; color: var(--mfd-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .desc { font-size: 12px; color: var(--mfd-text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .action { flex: 0 0 auto; display: flex; align-items: center; margin-left: 16px; }
  /* stack：窄面板下把控件换行到第二行 */
  :host([stack]) .row { flex-wrap: wrap; }
  :host([stack]) .info { flex-basis: calc(100% - 30px); }
  :host([stack]) .action { margin: 6px 0 0 30px; }
`
);
class F$ extends v {
  static get observedAttributes() {
    return ["icon", "title", "description"];
  }
  html() {
    const t = this.getAttribute("icon"), e = f(this.getAttribute("title") || ""), i = f(this.getAttribute("description") || "");
    return `<style>${x}${L$}</style>
      <div class="row" part="row">
        ${t ? `<span class="lead">${_(t, 18)}</span>` : ""}
        <div class="info"><span class="title">${e}</span>${i ? `<span class="desc">${i}</span>` : ""}</div>
        <div class="action"><slot></slot></div>
      </div>`;
  }
}
m("mfd-setting-row", F$);
const H$ = (
  /* css */
  `
  :host { display: block; position: relative; overflow: hidden; }
  .wrap { overflow: auto; height: 100%; width: 100%;
          scrollbar-width: none; -ms-overflow-style: none; }
  .wrap::-webkit-scrollbar { display: none; width: 0; height: 0; }
  .view { min-height: 100%; }

  /* bar 容器：Element 默认 opacity:0，hover 组件时显现 */
  .bar { position: absolute; z-index: 1; border-radius: 4px; opacity: 0;
         transition: opacity 120ms ease-out; background: transparent; }
  :host(:hover) .bar, :host(.dragging) .bar { opacity: 1; transition: opacity 340ms ease-out; }
  .bar.vertical { top: 2px; right: 2px; bottom: 2px; width: 6px; }
  .bar.horizontal { left: 2px; right: 2px; bottom: 2px; height: 6px; }
  /* Element: 竖直 thumb 宽度撑满 bar，水平 thumb 高度撑满 bar（否则 0 宽点不中） */
  .bar.vertical > .thumb { width: 100%; }
  .bar.horizontal > .thumb { height: 100%; }

  .thumb { position: relative; display: block; width: 0; height: 0; cursor: pointer;
           border-radius: inherit; user-select: none;
           background-color: var(--mfd-scroll-thumb, rgba(144,147,153,.3));
           transition: background-color .3s; }
  .thumb:hover, :host(.dragging) .thumb {
    background-color: var(--mfd-scroll-thumb-hover, rgba(144,147,153,.5));
  }
  :host([hidden]) { display: none; }
`
), O$ = {
  vertical: { offset: "offsetHeight", scroll: "scrollTop", scrollSize: "scrollHeight", client: "clientHeight", size: "height", axis: "Y", clientX: "clientY", direction: "top" },
  horizontal: { offset: "offsetWidth", scroll: "scrollLeft", scrollSize: "scrollWidth", client: "clientWidth", size: "width", axis: "X", clientX: "clientX", direction: "left" }
};
class R$ extends v {
  static get observedAttributes() {
    return ["noresize", "wrap-class"];
  }
  constructor() {
    super(), this._sizeWidth = "0", this._sizeHeight = "0", this._moveX = 0, this._moveY = 0;
  }
  html() {
    return this.getAttribute("wrap-class"), `<style>${x}${H$}</style>
      <div class="wrap" part="wrap">
        <div class="view" part="view"><slot></slot></div>
      </div>
      <div class="bar vertical" data-bar="vertical"><div class="thumb" data-thumb="vertical"></div></div>
      <div class="bar horizontal" data-bar="horizontal"><div class="thumb" data-thumb="horizontal"></div></div>`;
  }
  bind() {
    if (this._wrap = this.$(".wrap"), this._view = this.$(".view"), !!this._wrap) {
      if (this._cleanup?.(), this._wrap.addEventListener("scroll", this._onScroll = () => this._syncMove()), this.$$(".bar").forEach((t) => {
        const e = t.dataset.bar, i = O$[e], r = t.querySelector(".thumb");
        t.addEventListener("mousedown", (s) => this._clickTrack(s, t, r, i)), r.addEventListener("mousedown", (s) => this._startDrag(s, t, r, i));
      }), this._syncSize(), this._syncMove(), !this.has("noresize") && typeof ResizeObserver < "u") {
        this._ro = new ResizeObserver(() => this._syncSize()), this._ro.observe(this._view);
        const t = this.firstElementChild;
        t && this._ro.observe(t);
      }
      this._onWinResize = () => this._syncSize(), window.addEventListener("resize", this._onWinResize);
    }
  }
  _syncSize() {
    const t = this._wrap;
    if (!t) return;
    const e = t.clientHeight * 100 / (t.scrollHeight || 1), i = t.clientWidth * 100 / (t.scrollWidth || 1);
    this._sizeHeight = e < 100 ? `${e}%` : "", this._sizeWidth = i < 100 ? `${i}%` : "";
    const r = this.$('[data-thumb="vertical"]'), s = this.$('[data-thumb="horizontal"]');
    r && (r.style.height = this._sizeHeight), s && (s.style.width = this._sizeWidth);
  }
  _syncMove() {
    const t = this._wrap;
    if (!t) return;
    this._moveY = t.scrollTop * 100 / (t.clientHeight || 1), this._moveX = t.scrollLeft * 100 / (t.clientWidth || 1);
    const e = this.$('[data-thumb="vertical"]'), i = this.$('[data-thumb="horizontal"]');
    e && (e.style.transform = `translateY(${this._moveY}%)`), i && (i.style.transform = `translateX(${this._moveX}%)`);
  }
  _startDrag(t, e, i, r) {
    if (t.ctrlKey || t.button === 2) return;
    t.stopImmediatePropagation(), t.preventDefault(), this.classList.add("dragging");
    const s = this._wrap, n = i[r.offset] - (t[r.clientX] - i.getBoundingClientRect()[r.direction]);
    this._dragState = { barEl: e, thumb: i, bar: r, grab: n }, this._onMove = (a) => {
      const { barEl: d, thumb: c, bar: l, grab: h } = this._dragState;
      if (!h && h !== 0) return;
      const y = (d.getBoundingClientRect()[l.direction] - a[l.clientX]) * -1, g = c[l.offset] - h, w = (y - g) * 100 / (d[l.offset] || 1);
      s[l.scroll] = w * s[l.scrollSize] / 100;
    }, this._onUp = () => {
      this.classList.remove("dragging"), this._dragState = null, document.removeEventListener("mousemove", this._onMove), document.removeEventListener("mouseup", this._onUp), document.onselectstart = null;
    }, document.addEventListener("mousemove", this._onMove), document.addEventListener("mouseup", this._onUp), document.onselectstart = () => !1;
  }
  _clickTrack(t, e, i, r) {
    if (t.target === i) return;
    const s = this._wrap, n = Math.abs(t.target.getBoundingClientRect()[r.direction] - t[r.clientX]), a = i[r.offset] / 2, d = (n - a) * 100 / (e[r.offset] || 1);
    s[r.scroll] = d * s[r.scrollSize] / 100;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._cleanup?.();
  }
  _cleanup() {
    this._ro?.disconnect(), this._onWinResize && window.removeEventListener("resize", this._onWinResize), this._onMove && document.removeEventListener("mousemove", this._onMove), this._onUp && document.removeEventListener("mouseup", this._onUp);
  }
  /** 获取内部滚动容器，便于外部操作 scrollTop */
  get wrap() {
    return this._wrap;
  }
}
m("mfd-scrollbar", R$);
function E(o, t, e = {}) {
  class i extends t {
    connectedCallback() {
      Object.entries(e).forEach(([s, n]) => {
        this.hasAttribute(s) || this.setAttribute(s, n);
      }), super.connectedCallback();
    }
  }
  return m(o, i), i;
}
const Q$ = E("mfd-primary-button", Ie, { variant: "primary" }), tk = E("mfd-transparent-button", Ie, { variant: "transparent" }), ek = E("mfd-toggle-button", Ie, { variant: "toggle" }), ok = E("mfd-hyperlink-button", Ie, { variant: "link" }), ik = E("mfd-drop-down-button", Ie, { variant: "dropdown" }), rk = E("mfd-split-button", Ie, { variant: "dropdown" }), sk = E("mfd-pill-button", Ie, { pill: "" }), nk = E("mfd-tool-button", Fn, { variant: "transparent" }), ak = E("mfd-primary-tool-button", Fn, { variant: "primary" }), lk = E("mfd-check-box", Gd), dk = E("mfd-radio-button", Yd), ck = E("mfd-line-edit", Qe), hk = E("mfd-password-box", Qe, { password: "" }), uk = E("mfd-editable-combo-box", er, { editable: "" }), pk = E("mfd-model-combo-box", er), fk = E("mfd-acrylic-line-edit", Qe, { "no-border": "" }), gk = E("mfd-search-line-edit", Ud), mk = E("mfd-list-view", ec), bk = E("mfd-table-view", oc), vk = E("mfd-tree-view", ic), xk = E("mfd-card-widget", si), yk = E("mfd-simple-card-widget", si, { "no-padding": "" }), $k = E("mfd-elevated-card-widget", si, { elevated: "" }), kk = E("mfd-header-card-widget", si), wk = E("mfd-card-group-widget", si), Sk = E("mfd-tab-view", dc), _k = E("mfd-segmented-widget", cc), Ak = E("mfd-pips-pager", rc), Ck = E("mfd-indeterminate-progress-bar", tc, { indeterminate: "" }), zk = E("mfd-indeterminate-progress-ring", Qd, { indeterminate: "" }), Bk = E("mfd-dot-info-badge", Hn, { type: "dot" }), Ek = E("mfd-icon-info-badge", Hn, { type: "accent" }), Nk = E("mfd-horizontal-flip-view", On), Mk = E("mfd-vertical-flip-view", On, { vertical: "" }), Ik = E("mfd-scroll-area", nc), Pk = E("mfd-acrylic-flyout", Dn), Tk = E("mfd-acrylic-label", Dn), Lk = E("mfd-image-label", Jd), Fk = E("mfd-calendar-picker", hs), Hk = E("mfd-fast-calendar-picker", hs), Ok = E("mfd-date-time-picker", hs), Rk = E("mfd-am-time-picker", Rn), Dk = E("mfd-cycle-list-widget", Rn), Vk = E("mfd-color-dialog", uc), jk = E("mfd-combo-box-widget", er), Wk = E("mfd-select-widget", Zd), qk = [
  "mfd-primary-button",
  "mfd-transparent-button",
  "mfd-toggle-button",
  "mfd-hyperlink-button",
  "mfd-drop-down-button",
  "mfd-split-button",
  "mfd-pill-button",
  "mfd-tool-button",
  "mfd-primary-tool-button",
  "mfd-check-box",
  "mfd-radio-button",
  "mfd-line-edit",
  "mfd-password-box",
  "mfd-editable-combo-box",
  "mfd-model-combo-box",
  "mfd-acrylic-line-edit",
  "mfd-search-line-edit",
  "mfd-list-view",
  "mfd-table-view",
  "mfd-tree-view",
  "mfd-card-widget",
  "mfd-simple-card-widget",
  "mfd-elevated-card-widget",
  "mfd-header-card-widget",
  "mfd-card-group-widget",
  "mfd-tab-view",
  "mfd-segmented-widget",
  "mfd-pips-pager",
  "mfd-indeterminate-progress-bar",
  "mfd-indeterminate-progress-ring",
  "mfd-dot-info-badge",
  "mfd-icon-info-badge",
  "mfd-horizontal-flip-view",
  "mfd-vertical-flip-view",
  "mfd-scroll-area",
  "mfd-acrylic-flyout",
  "mfd-acrylic-label",
  "mfd-image-label",
  "mfd-calendar-picker",
  "mfd-fast-calendar-picker",
  "mfd-date-time-picker",
  "mfd-am-time-picker",
  "mfd-cycle-list-widget",
  "mfd-color-dialog",
  "mfd-combo-box-widget",
  "mfd-select-widget"
], D$ = {
  mfdButton: "mfd-button",
  mfdIconButton: "mfd-icon-button",
  mfdInput: "mfd-input",
  mfdTextarea: "mfd-textarea",
  mfdSearchBox: "mfd-search-box",
  mfdCheckbox: "mfd-checkbox",
  mfdRadio: "mfd-radio",
  mfdSwitch: "mfd-switch",
  mfdSlider: "mfd-slider",
  mfdSpinBox: "mfd-spin-box",
  mfdComboBox: "mfd-combo-box",
  mfdSelect: "mfd-select",
  mfdTag: "mfd-tag",
  mfdInfoBadge: "mfd-info-badge",
  mfdAvatar: "mfd-avatar",
  mfdDivider: "mfd-divider",
  mfdProgressBar: "mfd-progress-bar",
  mfdProgressRing: "mfd-progress-ring",
  mfdLoading: "mfd-loading",
  mfdCard: "mfd-card",
  mfdList: "mfd-list",
  mfdListItem: "mfd-list-item",
  mfdTable: "mfd-table",
  mfdTree: "mfd-tree",
  mfdPager: "mfd-pager",
  mfdBreadcrumb: "mfd-breadcrumb",
  mfdExpander: "mfd-expander",
  mfdStacked: "mfd-stacked",
  mfdStackedItem: "mfd-stacked-item",
  mfdScroller: "mfd-scroller",
  mfdScrollbar: "mfd-scrollbar",
  mfdFlipView: "mfd-flip-view",
  mfdFlipItem: "mfd-flip-item",
  mfdNavigation: "mfd-navigation",
  mfdNavItem: "mfd-nav-item",
  mfdNavSeparator: "mfd-nav-separator",
  mfdNavHeader: "mfd-nav-header",
  mfdPivot: "mfd-pivot",
  mfdPivotItem: "mfd-pivot-item",
  mfdSegmented: "mfd-segmented",
  mfdMenu: "mfd-menu",
  mfdMenuItem: "mfd-menu-item",
  mfdCommandBar: "mfd-command-bar",
  mfdSeparator: "mfd-separator",
  mfdTooltip: "mfd-tooltip",
  mfdPopover: "mfd-popover",
  mfdFlyout: "mfd-flyout",
  mfdInfoBar: "mfd-info-bar",
  mfdMessage: "mfd-message",
  mfdDialog: "mfd-dialog",
  mfdDrawer: "mfd-drawer",
  mfdTeachingTip: "mfd-teaching-tip",
  mfdStateTooltip: "mfd-state-tooltip",
  mfdCalendar: "mfd-calendar",
  mfdDatePicker: "mfd-date-picker",
  mfdTimePicker: "mfd-time-picker",
  mfdColorPicker: "mfd-color-picker",
  mfdAcrylic: "mfd-acrylic",
  mfdTitleBar: "mfd-title-bar",
  mfdSettingsCard: "mfd-settings-card",
  mfdDesktop: "mfd-desktop",
  mfdDesktopIcon: "mfd-desktop-icon",
  mfdWindow: "mfd-window",
  mfdTaskbar: "mfd-taskbar",
  mfdFlowGrid: "mfd-flow-grid",
  mfdTile: "mfd-tile",
  mfdBanner: "mfd-banner",
  mfdKeyValue: "mfd-key-value",
  mfdConsole: "mfd-console",
  mfdSteps: "mfd-steps",
  mfdDropzone: "mfd-dropzone",
  mfdRow: "mfd-row",
  mfdCol: "mfd-col",
  mfdContainer: "mfd-container",
  mfdHeader: "mfd-header",
  mfdAside: "mfd-aside",
  mfdMain: "mfd-main",
  mfdFooter: "mfd-footer",
  mfdForm: "mfd-form",
  mfdFormItem: "mfd-form-item",
  mfdSplit: "mfd-split",
  mfdSplitPane: "mfd-split-pane",
  mfdPanel: "mfd-panel"
}, Ha = {
  theme: Xo,
  message: yi,
  infoBar: Li,
  messageBox: S1,
  icon: _,
  icons: rn
}, Xk = {
  install(o, t = {}) {
    var e;
    (e = o.config).compilerOptions || (e.compilerOptions = {}), o.config.compilerOptions.isCustomElement = (i) => i.startsWith(py) || !!t.isCustomElement?.(i), Xo.init(t.theme), o.config.globalProperties.$mira = Ha, o.provide("mira", Ha);
  }
};
typeof document < "u" && Xo.init();
({
  ...D$
});
typeof document < "u" && uy();
export {
  qk as ALIASES,
  wy as AUTO_SCROLLBAR_CSS,
  D$ as COMPONENTS,
  ay as DARK_TOKENS,
  gr as DEFAULT_ACCENT,
  Ps as DEFAULT_ACCENT_DARK,
  ny as LIGHT_TOKENS,
  Dn as MfdAcrylic,
  Pk as MfdAcrylicFlyout,
  Tk as MfdAcrylicLabel,
  fk as MfdAcrylicLineEdit,
  Rk as MfdAmTimePicker,
  Y1 as MfdAside,
  Jd as MfdAvatar,
  C$ as MfdBanner,
  Ky as MfdBreadcrumb,
  Ie as MfdButton,
  I1 as MfdCalendar,
  Fk as MfdCalendarPicker,
  si as MfdCard,
  wk as MfdCardGroupWidget,
  xk as MfdCardWidget,
  lk as MfdCheckBox,
  Gd as MfdCheckbox,
  pc as MfdCol,
  Vk as MfdColorDialog,
  uc as MfdColorPicker,
  er as MfdComboBox,
  jk as MfdComboBoxAlias,
  c1 as MfdCommandBar,
  N$ as MfdConsole,
  q1 as MfdContainer,
  Dk as MfdCycleListWidget,
  hs as MfdDatePicker,
  Ok as MfdDateTimePicker,
  u$ as MfdDesktop,
  f$ as MfdDesktopIcon,
  w1 as MfdDialog,
  Vy as MfdDivider,
  Bk as MfdDotInfoBadge,
  A1 as MfdDrawer,
  ik as MfdDropDownButton,
  T$ as MfdDropzone,
  uk as MfdEditableComboBox,
  $k as MfdElevatedCardWidget,
  Zy as MfdExpander,
  Hk as MfdFastCalendarPicker,
  Qy as MfdFlipItem,
  On as MfdFlipView,
  w$ as MfdFlowGrid,
  b1 as MfdFlyout,
  Z1 as MfdFooter,
  e$ as MfdForm,
  i$ as MfdFormItem,
  U1 as MfdHeader,
  kk as MfdHeaderCardWidget,
  Nk as MfdHorizontalFlipView,
  ok as MfdHyperlinkButton,
  Cy as MfdIcon,
  Fn as MfdIconButton,
  Ek as MfdIconInfoBadge,
  Lk as MfdImageLabel,
  Ck as MfdIndeterminateProgressBar,
  zk as MfdIndeterminateProgressRing,
  Hn as MfdInfoBadge,
  Li as MfdInfoBar,
  Qe as MfdInput,
  B$ as MfdKeyValue,
  ck as MfdLineEdit,
  ec as MfdList,
  Uy as MfdListItem,
  mk as MfdListView,
  jy as MfdLoading,
  Q1 as MfdMain,
  l1 as MfdMenu,
  d1 as MfdMenuItem,
  y1 as MfdMessage,
  pk as MfdModelComboBox,
  i1 as MfdNavHeader,
  lc as MfdNavItem,
  o1 as MfdNavSeparator,
  ac as MfdNavigation,
  rc as MfdPager,
  d$ as MfdPanel,
  hk as MfdPasswordBox,
  sk as MfdPillButton,
  Ak as MfdPipsPager,
  dc as MfdPivot,
  s1 as MfdPivotItem,
  g1 as MfdPopover,
  Q$ as MfdPrimaryButton,
  ak as MfdPrimaryToolButton,
  tc as MfdProgressBar,
  Qd as MfdProgressRing,
  Yd as MfdRadio,
  dk as MfdRadioButton,
  j1 as MfdRow,
  Ik as MfdScrollArea,
  R$ as MfdScrollbar,
  nc as MfdScroller,
  Ud as MfdSearchBox,
  gk as MfdSearchLineEdit,
  cc as MfdSegmented,
  _k as MfdSegmentedWidget,
  Zd as MfdSelect,
  Wk as MfdSelectWidget,
  h1 as MfdSeparator,
  F$ as MfdSettingRow,
  R1 as MfdSettingsCard,
  yk as MfdSimpleCardWidget,
  Py as MfdSlider,
  Ly as MfdSpinBox,
  s$ as MfdSplit,
  rk as MfdSplitButton,
  a$ as MfdSplitPane,
  sc as MfdStacked,
  Jy as MfdStackedItem,
  B1 as MfdStateTooltip,
  I$ as MfdSteps,
  My as MfdSwitch,
  Sk as MfdTabView,
  oc as MfdTable,
  bk as MfdTableView,
  Oy as MfdTag,
  $$ as MfdTaskbar,
  z1 as MfdTeachingTip,
  zy as MfdTextarea,
  _$ as MfdTile,
  Rn as MfdTimePicker,
  H1 as MfdTitleBar,
  ek as MfdToggleButton,
  nk as MfdToolButton,
  p1 as MfdTooltip,
  tk as MfdTransparentButton,
  ic as MfdTree,
  vk as MfdTreeView,
  Mk as MfdVerticalFlipView,
  x$ as MfdWindow,
  Ha as Mira,
  v as MiraElement,
  yi as MiraMessage,
  S1 as MiraMessageBox,
  Xo as MiraTheme,
  Xk as MiraVue,
  $y as OFFICIAL_COMPAT_ATTRS,
  oy as PRESET_COLORS,
  ly as STATIC_TOKENS,
  py as TAG_PREFIX,
  We as applyPopoverPosition,
  Jt as attachAutoScrollbar,
  x as baseStyles,
  Ts as checkerboard,
  K as clamp,
  q$ as css,
  G$ as debounce,
  m as define,
  Ln as deriveAccent,
  f as escapeHtml,
  gy as findWindowBounds,
  ue as formatColor,
  Pr as getRect,
  sy as hexToHsv,
  iy as hexToRgb,
  Z$ as hexToRgba,
  Vt as hsvToHex,
  Ai as hsvToRgb,
  _ as icon,
  Tr as iconMarkup,
  rn as icons,
  X$ as interactionStyles,
  Y$ as isEditable,
  K$ as localeNumber,
  yy as officialPill,
  Ls as officialVariant,
  qe as onClickOutside,
  Po as parseColor,
  J$ as parseIcon,
  ds as placeArrow,
  my as placePopover,
  ry as rgbToHex,
  by as rgbToHsv,
  U$ as uid,
  ls as watchPopoverScroll,
  fy as windowsLogo
};
